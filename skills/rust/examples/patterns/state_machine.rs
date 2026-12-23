mod state_machine {
    #[derive(Debug, PartialEq, Eq)]
    enum Job {
        Queued { id: u32, attempts: u8 },
        Running { id: u32 },
        Done { id: u32 },
    }

    #[derive(Debug, PartialEq, Eq)]
    enum JobError {
        NotQueued,
        AttemptsExhausted,
    }

    impl Job {
        fn start(self) -> Result<Self, JobError> {
            match self {
                Self::Queued { id, attempts } if attempts < 3 => Ok(Self::Running { id }),
                Self::Queued { .. } => Err(JobError::AttemptsExhausted),
                Self::Running { .. } | Self::Done { .. } => Err(JobError::NotQueued),
            }
        }

        fn finish(self) -> Result<Self, JobError> {
            match self {
                Self::Running { id } => Ok(Self::Done { id }),
                Self::Queued { .. } | Self::Done { .. } => Err(JobError::NotQueued),
            }
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn queued_job_can_start_and_finish() {
            let running = Job::Queued { id: 7, attempts: 0 }.start().unwrap();
            assert_eq!(running, Job::Running { id: 7 });
            assert_eq!(running.finish(), Ok(Job::Done { id: 7 }));
        }

        #[test]
        fn terminal_or_running_jobs_cannot_start() {
            assert_eq!(Job::Running { id: 7 }.start(), Err(JobError::NotQueued));
            assert_eq!(Job::Done { id: 7 }.finish(), Err(JobError::NotQueued));
            assert_eq!(
                Job::Queued { id: 7, attempts: 3 }.start(),
                Err(JobError::AttemptsExhausted)
            );
        }
    }
}
