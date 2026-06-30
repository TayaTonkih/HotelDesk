package com.hoteldesk.config;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.lang.management.ManagementFactory;
import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/diagnostics")
public class DiagnosticsController {
    @GetMapping("/resources")
    public Map<String, Object> resources() {
        var runtime = Runtime.getRuntime();
        var operatingSystem = ManagementFactory.getOperatingSystemMXBean();
        var memory = ManagementFactory.getMemoryMXBean();

        return Map.of(
            "checkedAt", LocalDateTime.now(),
            "availableProcessors", runtime.availableProcessors(),
            "systemLoadAverage", operatingSystem.getSystemLoadAverage(),
            "jvmMemoryUsedMb", bytesToMb(memory.getHeapMemoryUsage().getUsed()),
            "jvmMemoryMaxMb", bytesToMb(memory.getHeapMemoryUsage().getMax()),
            "freeMemoryMb", bytesToMb(runtime.freeMemory()),
            "totalMemoryMb", bytesToMb(runtime.totalMemory())
        );
    }

    private long bytesToMb(long bytes) {
        if (bytes < 0) {
            return -1;
        }
        return bytes / 1024 / 1024;
    }
}
