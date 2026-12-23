mod injected_clock {
    trait Clock {
        fn now_ms(&self) -> u64;
    }

    struct TicketDesk<C> {
        clock: C,
    }

    impl<C: Clock> TicketDesk<C> {
        fn new(clock: C) -> Self {
            Self { clock }
        }

        fn is_overdue(&self, due_ms: u64) -> bool {
            self.clock.now_ms() > due_ms
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        struct FixedClock(u64);

        impl Clock for FixedClock {
            fn now_ms(&self) -> u64 {
                self.0
            }
        }

        #[test]
        fn evaluates_due_time_with_the_injected_clock() {
            let desk = TicketDesk::new(FixedClock(2_000));
            assert!(desk.is_overdue(1_999));
            assert!(!desk.is_overdue(2_000));
        }
    }
}
