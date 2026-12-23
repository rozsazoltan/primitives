mod shared_snapshot {
    use std::sync::Mutex;

    #[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
    struct Snapshot {
        completed: u64,
        elapsed_ms: u64,
    }

    #[derive(Default)]
    struct Metrics {
        inner: Mutex<Snapshot>,
    }

    impl Metrics {
        fn record(&self, elapsed_ms: u64) {
            let mut snapshot = self
                .inner
                .lock()
                .unwrap_or_else(|poisoned| poisoned.into_inner());
            snapshot.completed = snapshot.completed.saturating_add(1);
            snapshot.elapsed_ms = snapshot.elapsed_ms.saturating_add(elapsed_ms);
        }

        fn snapshot(&self) -> Snapshot {
            *self
                .inner
                .lock()
                .unwrap_or_else(|poisoned| poisoned.into_inner())
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn every_snapshot_is_coherent_under_concurrent_writers() {
            let metrics = Metrics::default();
            std::thread::scope(|scope| {
                for _ in 0..4 {
                    scope.spawn(|| {
                        for _ in 0..1_000 {
                            metrics.record(2);
                        }
                    });
                }
            });
            assert_eq!(
                metrics.snapshot(),
                Snapshot {
                    completed: 4_000,
                    elapsed_ms: 8_000,
                }
            );
        }
    }
}
