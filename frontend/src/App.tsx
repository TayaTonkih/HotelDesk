import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Layout,
  Menu,
  Modal,
  Select,
  Space,
  Table,
  Tag,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CalendarOutlined,
  HomeOutlined,
  PlusOutlined,
  ReloadOutlined,
  SearchOutlined,
  TeamOutlined,
  ToolOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;
const API_URL = "/api";

type Guest = {
  id: number;
  fullName: string;
  gender: string;
  passportSeries: string;
  passportNumber: string;
  birthDate: string;
  phone: string;
  email: string;
  createdAt: string;
};

type Room = {
  id: number;
  roomType: {
    id: number;
    name: string;
    pricePerNight: number;
    capacity: number;
  };
  status: {
    id: number;
    name: string;
  };
  number: string;
  floor: number;
  active: boolean;
};

type Booking = {
  id: number;
  guest: Guest;
  room: Room;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  status: string;
  guestCount: number;
  comment: string;
  createdAt: string;
};

type Payment = {
  id: number;
  booking: Booking;
  paidAt: string;
  amountDue: number;
  amountPaid: number;
  method: string;
  status: string;
};

type DashboardData = {
  guests: Guest[];
  rooms: Room[];
  bookings: Booking[];
  payments: Payment[];
};

type GuestForm = {
  fullName: string;
  gender: string;
  passportSeries: string;
  passportNumber: string;
  birthDate?: string;
  phone?: string;
  email?: string;
};

type BookingForm = {
  guestId: number;
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  guestCount: number;
  comment?: string;
};

type PaymentForm = {
  amountDue: number;
  amountPaid: number;
  method: string;
};

type PaymentMode = "payment" | "checkin";

type AuthUser = {
  userId: number;
  fullName: string;
  login: string;
  role: string;
  token: string;
};

type LoginForm = {
  login: string;
  password: string;
};

type RegisterForm = {
  fullName: string;
  login: string;
  password: string;
  role: string;
};

async function requestJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    ...options,
  });

  const text = await response.text();
  if (!response.ok) {
    let messageText = text || `Ошибка запроса: ${response.status}`;
    try {
      const errorBody = JSON.parse(text) as { details?: string; error?: string };
      messageText = errorBody.details || errorBody.error || messageText;
    } catch {
      // The server can return either JSON or plain text.
    }
    throw new Error(messageText);
  }

  return (text ? JSON.parse(text) : undefined) as T;
}

function formatDate(value?: string) {
  if (!value) {
    return "";
  }
  return new Intl.DateTimeFormat("ru-RU").format(new Date(value));
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function isToday(value: string) {
  return value === todayIso();
}

export function App() {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [data, setData] = useState<DashboardData>({ guests: [], rooms: [], bookings: [], payments: [] });
  const [activeSection, setActiveSection] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string | undefined>();
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string | undefined>();
  const [guestGenderFilter, setGuestGenderFilter] = useState<string | undefined>();
  const [roomStatusFilter, setRoomStatusFilter] = useState<string | undefined>();
  const [roomTypeFilter, setRoomTypeFilter] = useState<string | undefined>();
  const [roomFloorFilter, setRoomFloorFilter] = useState<number | undefined>();
  const [roomCapacityFilter, setRoomCapacityFilter] = useState<number | undefined>();
  const [roomMinPriceFilter, setRoomMinPriceFilter] = useState<number | undefined>();
  const [roomMaxPriceFilter, setRoomMaxPriceFilter] = useState<number | undefined>();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [guestModalOpen, setGuestModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("payment");
  const [guestForm] = Form.useForm<GuestForm>();
  const [bookingForm] = Form.useForm<BookingForm>();
  const [paymentForm] = Form.useForm<PaymentForm>();
  const [loginForm] = Form.useForm<LoginForm>();
  const [registerForm] = Form.useForm<RegisterForm>();
  const selectedRoomId = Form.useWatch("roomId", bookingForm);
  const selectedRoomForBooking = data.rooms.find((room) => room.id === selectedRoomId);

  async function login(values: LoginForm) {
    setSaving(true);
    try {
      const user = await requestJson<AuthUser>("/auth/login", {
        method: "POST",
        body: JSON.stringify(values),
      });
      setCurrentUser(user);
      message.success("Вход выполнен");
      await loadData();
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Не удалось войти");
    } finally {
      setSaving(false);
    }
  }

  async function register(values: RegisterForm) {
    setSaving(true);
    try {
      const user = await requestJson<AuthUser>("/auth/register", {
        method: "POST",
        body: JSON.stringify(values),
      });
      setCurrentUser(user);
      message.success("Пользователь зарегистрирован");
      await loadData();
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Не удалось зарегистрироваться");
    } finally {
      setSaving(false);
    }
  }

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [guests, rooms, bookings, payments] = await Promise.all([
        requestJson<Guest[]>("/guests"),
        requestJson<Room[]>("/rooms"),
        requestJson<Booking[]>("/bookings"),
        requestJson<Payment[]>("/payments"),
      ]);
      setData({ guests, rooms, bookings, payments });
    } catch (exception) {
      setError(exception instanceof Error ? exception.message : "Не удалось загрузить данные");
    } finally {
      setLoading(false);
    }
  }

  function openGuestModal(guest?: Guest) {
    setSelectedGuest(guest ?? null);
    if (guest) {
      guestForm.setFieldsValue({
        fullName: guest.fullName,
        gender: guest.gender,
        passportSeries: guest.passportSeries,
        passportNumber: guest.passportNumber,
        birthDate: guest.birthDate,
        phone: guest.phone,
        email: guest.email,
      });
    } else {
      guestForm.resetFields();
    }
    setGuestModalOpen(true);
  }

  function closeGuestModal() {
    setGuestModalOpen(false);
    setSelectedGuest(null);
    guestForm.resetFields();
  }

  async function saveGuest(values: GuestForm) {
    setSaving(true);
    try {
      await requestJson<Guest>(selectedGuest ? `/guests/${selectedGuest.id}` : "/guests", {
        method: selectedGuest ? "PUT" : "POST",
        body: JSON.stringify(values),
      });
      message.success(selectedGuest ? "Данные гостя обновлены" : "Гость создан");
      closeGuestModal();
      await loadData();
      setActiveSection("guests");
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Данные гостя не были сохранены");
    } finally {
      setSaving(false);
    }
  }

  async function deleteGuest(guest: Guest) {
    Modal.confirm({
      title: "Удалить гостя?",
      content: guest.fullName,
      okText: "Удалить",
      okButtonProps: { danger: true },
      cancelText: "Отмена",
      async onOk() {
        setSaving(true);
        try {
          await requestJson<void>(`/guests/${guest.id}`, { method: "DELETE" });
          message.success("Гость удален");
          await loadData();
        } catch (exception) {
          message.error(exception instanceof Error ? exception.message : "Гость не был удален");
        } finally {
          setSaving(false);
        }
      },
    });
  }

  async function createBooking(values: BookingForm) {
    const room = data.rooms.find((item) => item.id === values.roomId);
    if (room && values.guestCount > room.roomType.capacity) {
      message.error(`В этот номер можно заселить максимум ${room.roomType.capacity} гост.`);
      return;
    }
    if (room && room.status.name !== "Свободна") {
      message.error("Для новой брони можно выбрать только свободный номер");
      return;
    }

    setSaving(true);
    try {
      await requestJson<Booking>("/bookings", {
        method: "POST",
        body: JSON.stringify(values),
      });
      message.success("Бронирование создано");
      setBookingModalOpen(false);
      bookingForm.resetFields();
      await loadData();
      setActiveSection("bookings");
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Бронирование не было создано");
    } finally {
      setSaving(false);
    }
  }

  async function updateBookingStatus(booking: Booking, status: string) {
    setSaving(true);
    try {
      await requestJson<Booking>(`/bookings/${booking.id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      message.success("Статус брони обновлен");
      await loadData();
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Статус не был обновлен");
    } finally {
      setSaving(false);
    }
  }

  function openPaymentModal(booking: Booking, mode: PaymentMode = "payment") {
    setSelectedBooking(booking);
    setPaymentMode(mode);
    paymentForm.setFieldsValue({
      amountDue: Number(booking.room.roomType.pricePerNight) * Math.max(booking.nights || 1, 1),
      amountPaid: Number(booking.room.roomType.pricePerNight) * Math.max(booking.nights || 1, 1),
      method: "Карта",
    });
    setPaymentModalOpen(true);
  }

  async function createPayment(values: PaymentForm) {
    if (!selectedBooking) {
      return;
    }

    if (paymentMode === "checkin" && Number(values.amountPaid) <= 0) {
      message.error("Для заселения нужно указать оплату или частичную предоплату");
      return;
    }

    setSaving(true);
    try {
      await requestJson<Payment>("/payments", {
        method: "POST",
        body: JSON.stringify({ ...values, bookingId: selectedBooking.id }),
      });
      if (paymentMode === "checkin") {
        await requestJson<Booking>(`/bookings/${selectedBooking.id}/status`, {
          method: "PUT",
          body: JSON.stringify({ status: "Заезд выполнен" }),
        });
      }
      message.success("Оплата сохранена");
      setPaymentModalOpen(false);
      setSelectedBooking(null);
      paymentForm.resetFields();
      await loadData();
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Оплата не была сохранена");
    } finally {
      setSaving(false);
    }
  }

  async function updateRoomStatus(room: Room, status: string) {
    setSaving(true);
    try {
      await requestJson<Room>(`/rooms/${room.id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      message.success("Статус номера обновлен");
      await loadData();
    } catch (exception) {
      message.error(exception instanceof Error ? exception.message : "Статус номера не был обновлен");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    if (currentUser) {
      loadData();
    }
  }, []);

  const filteredBookings = useMemo(() => {
    const value = search.trim().toLowerCase();
    return data.bookings.filter((booking) => {
      const payment = paymentForBooking(booking.id);
      const matchesSearch =
        !value ||
        [
        booking.guest.fullName,
        booking.room.number,
        booking.room.roomType.name,
        booking.status,
        booking.comment,
      ]
        .filter(Boolean)
          .some((field) => field.toLowerCase().includes(value));

      const matchesStatus = !bookingStatusFilter || booking.status === bookingStatusFilter;
      const matchesPayment = !paymentStatusFilter || payment?.status === paymentStatusFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [data.bookings, data.payments, search, bookingStatusFilter, paymentStatusFilter]);

  const filteredGuests = useMemo(() => {
    const value = search.trim().toLowerCase();
    return data.guests.filter((guest) => {
      const matchesSearch =
        !value ||
        [guest.fullName, guest.phone, guest.email, guest.passportSeries, guest.passportNumber]
        .filter(Boolean)
          .some((field) => field.toLowerCase().includes(value));
      const matchesGender = !guestGenderFilter || guest.gender === guestGenderFilter;

      return matchesSearch && matchesGender;
    });
  }, [data.guests, search, guestGenderFilter]);

  const filteredRooms = useMemo(() => {
    const value = search.trim().toLowerCase();
    return data.rooms.filter((room) => {
      const matchesSearch =
        !value ||
        [room.number, room.roomType.name, room.status.name, String(room.floor)]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(value));

      const matchesStatus = !roomStatusFilter || room.status.name === roomStatusFilter;
      const matchesType = !roomTypeFilter || room.roomType.name === roomTypeFilter;
      const matchesFloor = !roomFloorFilter || room.floor === roomFloorFilter;
      const matchesCapacity = !roomCapacityFilter || room.roomType.capacity >= roomCapacityFilter;
      const matchesMinPrice = !roomMinPriceFilter || Number(room.roomType.pricePerNight) >= roomMinPriceFilter;
      const matchesPrice = !roomMaxPriceFilter || Number(room.roomType.pricePerNight) <= roomMaxPriceFilter;

      return matchesSearch && matchesStatus && matchesType && matchesFloor && matchesCapacity && matchesMinPrice && matchesPrice;
    });
  }, [
    data.rooms,
    search,
    roomStatusFilter,
    roomTypeFilter,
    roomFloorFilter,
    roomCapacityFilter,
    roomMinPriceFilter,
    roomMaxPriceFilter,
  ]);

  const roomTypeOptions = useMemo(
    () => [...new Set(data.rooms.map((room) => room.roomType.name))].map((name) => ({ value: name, label: name })),
    [data.rooms]
  );
  const roomFloorOptions = useMemo(
    () =>
      [...new Set(data.rooms.map((room) => room.floor))]
        .sort((left, right) => left - right)
        .map((floor) => ({ value: floor, label: `${floor} этаж` })),
    [data.rooms]
  );
  const bookingStatusOptions = useMemo(
    () => [...new Set(data.bookings.map((booking) => booking.status))].map((status) => ({ value: status, label: status })),
    [data.bookings]
  );
  const paymentStatusOptions = useMemo(
    () => [...new Set(data.payments.map((payment) => payment.status))].map((status) => ({ value: status, label: status })),
    [data.payments]
  );

  function resetFilters() {
    setBookingStatusFilter(undefined);
    setPaymentStatusFilter(undefined);
    setGuestGenderFilter(undefined);
    setRoomStatusFilter(undefined);
    setRoomTypeFilter(undefined);
    setRoomFloorFilter(undefined);
    setRoomCapacityFilter(undefined);
    setRoomMinPriceFilter(undefined);
    setRoomMaxPriceFilter(undefined);
  }

  const availableRooms = data.rooms.filter((room) => room.status.name === "Свободна").length;
  const activeBookings = data.bookings.filter(
    (booking) => !["Отменено", "Выезд выполнен"].includes(booking.status)
  ).length;
  const todayArrivals = data.bookings.filter((booking) => isToday(booking.checkInDate)).length;
  const todayDepartures = data.bookings.filter((booking) => isToday(booking.checkOutDate)).length;

  function paymentForBooking(bookingId: number) {
    return data.payments
      .filter((payment) => payment.booking.id === bookingId)
      .sort((left, right) => right.id - left.id)[0];
  }

  function guestHasBookings(guestId: number) {
    return data.bookings.some((booking) => booking.guest.id === guestId);
  }

  const bookingColumns: ColumnsType<Booking> = [
    { title: "Номер", dataIndex: ["room", "number"], width: 90 },
    { title: "Тип", dataIndex: ["room", "roomType", "name"], width: 140 },
    { title: "Гость", dataIndex: ["guest", "fullName"] },
    {
      title: "Период",
      width: 190,
      render: (_, booking) => `${formatDate(booking.checkInDate)} - ${formatDate(booking.checkOutDate)}`,
    },
    {
      title: "Статус",
      dataIndex: "status",
      width: 170,
      render: (value: string) => {
        const color = value === "Забронировано" ? "blue" : value === "Подтверждено" ? "green" : "orange";
        return <Tag color={color}>{value}</Tag>;
      },
    },
    { title: "Гостей", dataIndex: "guestCount", width: 90 },
    {
      title: "Оплата",
      width: 170,
      render: (_, booking) => {
        const payment = paymentForBooking(booking.id);
        if (!payment) {
          return <Badge status="default" text="Нет оплаты" />;
        }
        const badgeStatus = payment.status === "Оплачено" ? "success" : payment.status === "Частично оплачено" ? "warning" : "error";
        return <Badge status={badgeStatus} text={payment.status} />;
      },
    },
    {
      title: "Действия",
      width: 320,
      render: (_, booking) => {
        const isReserved = booking.status === "Забронировано";
        const isConfirmed = booking.status === "Подтверждено";
        const isCheckedIn = booking.status === "Заезд выполнен";
        const isFinished = booking.status === "Выезд выполнен" || booking.status === "Отменено";

        return (
          <Space wrap>
            <Button
              size="small"
              disabled={!isReserved || saving}
              onClick={() => updateBookingStatus(booking, "Подтверждено")}
            >
              Подтвердить
            </Button>
            <Button
              size="small"
              type="primary"
              disabled={isFinished || isCheckedIn || saving}
              onClick={() => openPaymentModal(booking, "checkin")}
            >
              Заселить
            </Button>
            <Button size="small" disabled={isFinished || saving} onClick={() => openPaymentModal(booking)}>
              Оплата
            </Button>
            <Button
              size="small"
              danger
              disabled={!isCheckedIn || saving}
              onClick={() => updateBookingStatus(booking, "Выезд выполнен")}
            >
              Выселить
            </Button>
          </Space>
        );
      },
    },
  ];

  const guestColumns: ColumnsType<Guest> = [
    { title: "ФИО", dataIndex: "fullName" },
    { title: "Телефон", dataIndex: "phone", width: 160 },
    { title: "Почта", dataIndex: "email", width: 220 },
    {
      title: "Паспорт",
      width: 150,
      render: (_, guest) => `${guest.passportSeries} ${guest.passportNumber}`,
    },
    {
      title: "Действия",
      width: 190,
      render: (_, guest) => {
        const hasBookings = guestHasBookings(guest.id);
        return (
          <Space wrap>
            <Button size="small" onClick={() => openGuestModal(guest)}>
              Изменить
            </Button>
            <Button
              size="small"
              danger
              disabled={saving || hasBookings}
              title={hasBookings ? "Нельзя удалить гостя, у которого есть бронирования" : undefined}
              onClick={() => deleteGuest(guest)}
            >
              Удалить
            </Button>
          </Space>
        );
      },
    },
  ];

  const roomColumns: ColumnsType<Room> = [
    { title: "Номер", dataIndex: "number", width: 90 },
    { title: "Тип", dataIndex: ["roomType", "name"] },
    { title: "Этаж", dataIndex: "floor", width: 90 },
    { title: "Мест", dataIndex: ["roomType", "capacity"], width: 100 },
    {
      title: "Цена",
      dataIndex: ["roomType", "pricePerNight"],
      width: 130,
      render: (value: number) => `${Number(value).toLocaleString("ru-RU")} руб.`,
    },
    {
      title: "Статус",
      dataIndex: ["status", "name"],
      width: 140,
      render: (value: string) => <Badge status={value === "Свободна" ? "success" : "warning"} text={value} />,
    },
    {
      title: "Действия",
      width: 180,
      render: (_, room) => (
        <Button
          size="small"
          disabled={room.status.name !== "На уборке" || saving}
          onClick={() => updateRoomStatus(room, "Свободна")}
        >
          Завершить уборку
        </Button>
      ),
    },
  ];

  if (!currentUser) {
    return (
      <Layout className="auth-shell">
        <Card className="auth-card">
          <div className="auth-brand">HotelDesk</div>
          <div className="auth-subtitle">Рабочее место администратора гостиницы</div>
          <Space.Compact className="auth-switch">
            <Button type={authMode === "login" ? "primary" : "default"} onClick={() => setAuthMode("login")}>
              Вход
            </Button>
            <Button type={authMode === "register" ? "primary" : "default"} onClick={() => setAuthMode("register")}>
              Регистрация
            </Button>
          </Space.Compact>

          {authMode === "login" ? (
            <Form form={loginForm} layout="vertical" onFinish={login}>
              <Form.Item name="login" label="Логин" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="password" label="Пароль" rules={[{ required: true }]}>
                <Input.Password />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={saving} block>
                Войти
              </Button>
            </Form>
          ) : (
            <Form
              form={registerForm}
              layout="vertical"
              onFinish={register}
              initialValues={{ role: "Сотрудник ресепшена" }}
            >
              <Form.Item name="fullName" label="ФИО пользователя" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="login" label="Логин" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item name="password" label="Пароль" rules={[{ required: true, min: 6 }]}>
                <Input.Password />
              </Form.Item>
              <Form.Item name="role" label="Роль" rules={[{ required: true }]}>
                <Select
                  options={[
                    { value: "Администратор", label: "Администратор" },
                    { value: "Сотрудник ресепшена", label: "Сотрудник ресепшена" },
                    { value: "Менеджер", label: "Менеджер" },
                  ]}
                />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={saving} block>
                Зарегистрироваться
              </Button>
            </Form>
          )}
        </Card>
      </Layout>
    );
  }

  return (
    <Layout className="app-shell">
      <Sider width={236} className="sidebar">
        <div className="brand">HotelDesk</div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[activeSection]}
          onClick={({ key }) => setActiveSection(key)}
          items={[
            { key: "dashboard", icon: <HomeOutlined />, label: "Рабочий экран" },
            { key: "bookings", icon: <CalendarOutlined />, label: "Бронирования" },
            { key: "guests", icon: <TeamOutlined />, label: "Гости" },
            { key: "rooms", icon: <ToolOutlined />, label: "Номера" },
          ]}
        />
      </Sider>
      <Layout>
        <Header className="topbar">
          <Input
            className="global-search"
            prefix={<SearchOutlined />}
            placeholder="Поиск гостя, номера или брони"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Space>
            <Tag>{currentUser.fullName}</Tag>
            <Button icon={<ReloadOutlined />} onClick={loadData} loading={loading}>
              Обновить
            </Button>
            <Button icon={<PlusOutlined />} onClick={() => openGuestModal()}>
              Новый гость
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setBookingModalOpen(true)}>
              Новая бронь
            </Button>
            <Button onClick={() => setCurrentUser(null)}>Выйти</Button>
          </Space>
        </Header>
        <Content className="content">
          {error && <Alert className="page-alert" type="error" message={error} showIcon />}

          <section className="metrics">
            <Card>
              <div className="metric-value">{todayArrivals}</div>
              <div className="metric-label">Заездов сегодня</div>
            </Card>
            <Card>
              <div className="metric-value">{todayDepartures}</div>
              <div className="metric-label">Выездов сегодня</div>
            </Card>
            <Card>
              <div className="metric-value">{availableRooms}</div>
              <div className="metric-label">Свободных номеров</div>
            </Card>
            <Card>
              <div className="metric-value">{activeBookings}</div>
              <div className="metric-label">Активных броней</div>
            </Card>
          </section>

          {(activeSection === "dashboard" || activeSection === "bookings") && (
            <section className="workspace">
              <Space className="section-head" align="center">
                <h1>Брони и размещение</h1>
                <Space>
                  <Tag color="processing">{filteredBookings.length} из {data.bookings.length}</Tag>
                  <Button size="small" onClick={resetFilters}>Сбросить фильтры</Button>
                </Space>
              </Space>
              <div className="filter-bar">
                <Select
                  allowClear
                  placeholder="Статус брони"
                  value={bookingStatusFilter}
                  onChange={setBookingStatusFilter}
                  options={bookingStatusOptions}
                />
                <Select
                  allowClear
                  placeholder="Статус оплаты"
                  value={paymentStatusFilter}
                  onChange={setPaymentStatusFilter}
                  options={paymentStatusOptions}
                />
              </div>
              <Table
                rowKey="id"
                columns={bookingColumns}
                dataSource={filteredBookings}
                loading={loading}
                pagination={{ pageSize: 6 }}
              />
            </section>
          )}

          {activeSection === "guests" && (
            <section className="workspace">
              <Space className="section-head" align="center">
                <h1>Гости</h1>
                <Space>
                  <Tag>{filteredGuests.length} из {data.guests.length}</Tag>
                  <Button size="small" onClick={resetFilters}>Сбросить фильтры</Button>
                </Space>
              </Space>
              <div className="filter-bar">
                <Select
                  allowClear
                  placeholder="Пол"
                  value={guestGenderFilter}
                  onChange={setGuestGenderFilter}
                  options={[
                    { value: "М", label: "Мужской" },
                    { value: "Ж", label: "Женский" },
                  ]}
                />
              </div>
              <Table rowKey="id" columns={guestColumns} dataSource={filteredGuests} loading={loading} />
            </section>
          )}

          {activeSection === "rooms" && (
            <section className="workspace">
              <Space className="section-head" align="center">
                <h1>Номерной фонд</h1>
                <Space>
                  <Tag>{filteredRooms.length} из {data.rooms.length}</Tag>
                  <Button size="small" onClick={resetFilters}>Сбросить фильтры</Button>
                </Space>
              </Space>
              <div className="filter-bar room-filters">
                <Select
                  allowClear
                  placeholder="Статус"
                  value={roomStatusFilter}
                  onChange={setRoomStatusFilter}
                  options={[
                    { value: "Свободна", label: "Свободна" },
                    { value: "Занята", label: "Занята" },
                    { value: "На уборке", label: "На уборке" },
                    { value: "На ремонте", label: "На ремонте" },
                  ]}
                />
                <Select
                  allowClear
                  placeholder="Тип номера"
                  value={roomTypeFilter}
                  onChange={setRoomTypeFilter}
                  options={roomTypeOptions}
                />
                <Select
                  allowClear
                  placeholder="Этаж"
                  value={roomFloorFilter}
                  onChange={setRoomFloorFilter}
                  options={roomFloorOptions}
                />
                <InputNumber
                  min={1}
                  placeholder="Гостей от"
                  value={roomCapacityFilter}
                  onChange={(value) => setRoomCapacityFilter(value ?? undefined)}
                />
                <InputNumber
                  min={0}
                  placeholder="Цена от"
                  value={roomMinPriceFilter}
                  onChange={(value) => setRoomMinPriceFilter(value ?? undefined)}
                />
                <InputNumber
                  min={0}
                  placeholder="Цена до"
                  value={roomMaxPriceFilter}
                  onChange={(value) => setRoomMaxPriceFilter(value ?? undefined)}
                />
              </div>
              <Table rowKey="id" columns={roomColumns} dataSource={filteredRooms} loading={loading} />
            </section>
          )}
        </Content>
      </Layout>

      <Modal
        title={selectedGuest ? "Редактирование гостя" : "Новый гость"}
        open={guestModalOpen}
        onCancel={closeGuestModal}
        onOk={() => guestForm.submit()}
        confirmLoading={saving}
        destroyOnClose
      >
        <Form form={guestForm} layout="vertical" onFinish={saveGuest}>
          <Form.Item
            name="fullName"
            label="ФИО"
            rules={[
              { required: true, message: "Введите ФИО гостя" },
              { max: 100, message: "ФИО должно быть не длиннее 100 символов" },
            ]}
          >
            <Input placeholder="Ivanov Ivan Ivanovich" />
          </Form.Item>
          <Form.Item name="gender" label="Пол" rules={[{ required: true, message: "Выберите пол" }]}>
            <Select
              options={[
                { value: "М", label: "Мужской" },
                { value: "Ж", label: "Женский" },
              ]}
            />
          </Form.Item>
          <Space className="form-row">
            <Form.Item
              name="passportSeries"
              label="Серия паспорта"
              normalize={(value) => value?.replace(/\D/g, "")}
              rules={[
                { required: true, message: "Введите серию паспорта" },
                { pattern: /^\d{4}$/, message: "Серия паспорта: только 4 цифры" },
              ]}
            >
              <Input maxLength={4} inputMode="numeric" placeholder="1234" />
            </Form.Item>
            <Form.Item
              name="passportNumber"
              label="Номер паспорта"
              normalize={(value) => value?.replace(/\D/g, "")}
              rules={[
                { required: true, message: "Введите номер паспорта" },
                { pattern: /^\d{6}$/, message: "Номер паспорта: только 6 цифр" },
              ]}
            >
              <Input maxLength={6} inputMode="numeric" placeholder="567890" />
            </Form.Item>
          </Space>
          <Form.Item name="birthDate" label="Дата рождения">
            <Input type="date" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Телефон"
            rules={[{ pattern: /^\+?\d{10,15}$/, message: "Телефон: только цифры, можно начать с +" }]}
          >
            <Input placeholder="+79000000000" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Электронная почта"
            rules={[{ type: "email", message: "Введите корректную почту" }]}
          >
            <Input type="email" placeholder="guest@example.com" />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Новая бронь"
        open={bookingModalOpen}
        onCancel={() => setBookingModalOpen(false)}
        onOk={() => bookingForm.submit()}
        confirmLoading={saving}
        destroyOnClose
      >
        <Form form={bookingForm} layout="vertical" onFinish={createBooking} initialValues={{ guestCount: 1 }}>
          <Form.Item name="guestId" label="Гость" rules={[{ required: true }]}>
            <Select
              showSearch
              optionFilterProp="label"
              options={data.guests.map((guest) => ({ value: guest.id, label: guest.fullName }))}
            />
          </Form.Item>
          <Form.Item name="roomId" label="Номер" rules={[{ required: true }]}>
            <Select
              showSearch
              optionFilterProp="label"
              onChange={(roomId) => {
                const room = data.rooms.find((item) => item.id === roomId);
                const guests = bookingForm.getFieldValue("guestCount");
                if (room && guests > room.roomType.capacity) {
                  bookingForm.setFieldValue("guestCount", room.roomType.capacity);
                }
              }}
              options={data.rooms.map((room) => ({
                value: room.id,
                label: `${room.number} - ${room.roomType.name}, до ${room.roomType.capacity} гост. - ${room.status.name}`,
                disabled: room.status.name !== "Свободна",
              }))}
            />
          </Form.Item>
          <Space className="form-row">
            <Form.Item name="checkInDate" label="Дата заезда" rules={[{ required: true }]}>
              <Input type="date" min={todayIso()} />
            </Form.Item>
            <Form.Item name="checkOutDate" label="Дата выезда" rules={[{ required: true }]}>
              <Input type="date" min={todayIso()} />
            </Form.Item>
          </Space>
          <Form.Item
            name="guestCount"
            label="Количество гостей"
            extra={selectedRoomForBooking ? `Максимум для выбранного номера: ${selectedRoomForBooking.roomType.capacity}` : undefined}
            rules={[
              { required: true, message: "Укажите количество гостей" },
              {
                validator: (_, value) => {
                  if (!selectedRoomForBooking || !value || value <= selectedRoomForBooking.roomType.capacity) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error(`В этот номер можно заселить максимум ${selectedRoomForBooking.roomType.capacity} гост.`)
                  );
                },
              },
            ]}
          >
            <InputNumber min={1} max={selectedRoomForBooking?.roomType.capacity ?? 10} className="full-width" />
          </Form.Item>
          <Form.Item name="comment" label="Комментарий">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={paymentMode === "checkin" ? "Оплата и заселение" : "Оплата бронирования"}
        open={paymentModalOpen}
        onCancel={() => setPaymentModalOpen(false)}
        onOk={() => paymentForm.submit()}
        confirmLoading={saving}
        destroyOnClose
      >
        {selectedBooking && (
          <Alert
            className="page-alert"
            type="info"
            showIcon
            message={
              paymentMode === "checkin"
                ? `Укажите оплату при заселении или доплату после предоплаты: ${selectedBooking.guest.fullName}, номер ${selectedBooking.room.number}`
                : `${selectedBooking.guest.fullName}, номер ${selectedBooking.room.number}, ${formatDate(selectedBooking.checkInDate)} - ${formatDate(selectedBooking.checkOutDate)}`
            }
          />
        )}
        <Form form={paymentForm} layout="vertical" onFinish={createPayment}>
          <Form.Item name="amountDue" label="Сумма к оплате" rules={[{ required: true }]}>
            <InputNumber min={0} className="full-width" />
          </Form.Item>
          <Form.Item name="amountPaid" label="Оплачено" rules={[{ required: true }]}>
            <InputNumber min={0} className="full-width" />
          </Form.Item>
          <Form.Item name="method" label="Способ оплаты" rules={[{ required: true }]}>
            <Select
              options={[
                { value: "Наличные", label: "Наличные" },
                { value: "Карта", label: "Карта" },
                { value: "Безналичный расчёт", label: "Безналичный расчёт" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
}
