use tokio::task::JoinSet;

pub async fn double_all(values: Vec<u32>, limit: usize) -> Result<Vec<u32>, String> {
    if limit == 0 {
        return Err("limit must be positive".to_string());
    }
    let mut values = values.into_iter();
    let mut set = JoinSet::new();
    let mut results = Vec::new();
    let mut in_flight = 0;

    loop {
        while in_flight < limit {
            let Some(value) = values.next() else { break };
            set.spawn(async move { value.checked_mul(2).ok_or("overflow") });
            in_flight += 1;
        }
        if in_flight == 0 {
            return Ok(results);
        }
        match set.join_next().await {
            Some(Ok(Ok(value))) => {
                results.push(value);
                in_flight -= 1;
            }
            Some(Ok(Err(error))) => {
                set.abort_all();
                return Err(error.to_string());
            }
            Some(Err(error)) => {
                set.abort_all();
                return Err(format!("task failed: {error}"));
            }
            None => return Ok(results),
        }
    }
}

#[tokio::test]
async fn doubles_with_bounded_in_flight_tasks() {
    let mut result = double_all(vec![1, 2, 3, 4, 5], 2).await.unwrap();
    result.sort_unstable();
    assert_eq!(result, vec![2, 4, 6, 8, 10]);
}

#[tokio::test]
async fn stops_on_overflow() {
    assert_eq!(
        double_all(vec![u32::MAX], 1).await,
        Err("overflow".to_string())
    );
}

#[tokio::test]
async fn rejects_a_zero_limit() {
    assert_eq!(
        double_all(vec![1], 0).await,
        Err("limit must be positive".to_string())
    );
}
