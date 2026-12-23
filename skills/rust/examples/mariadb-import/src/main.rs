use std::io::{self, Read, Write};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    const LIMIT: u64 = 1_048_576;
    let input = io::stdin().lock().take(LIMIT + 1);
    let mut csv = csv::ReaderBuilder::new().delimiter(b';').from_reader(input);
    if csv.headers()?.iter().ne(["event", "animal", "kg"]) {
        return Err("unexpected header".into());
    }
    let mut row = csv::StringRecord::new();
    let mut out = io::BufWriter::new(io::stdout().lock());
    while csv.read_record(&mut row)? {
        let event: u64 = row[0].parse()?;
        let code = &row[1];
        if event == 0 || code.len() != 4 || !code.bytes().all(|b| b.is_ascii_digit()) {
            return Err("invalid identity".into());
        }
        let grams = row[2].parse::<u32>()?.checked_mul(1000).ok_or("overflow")?;
        writeln!(out, "{event}\t{code}\t{grams}")?;
    }
    if csv.into_inner().limit() == 0 {
        return Err("input too large".into());
    }
    out.flush()?;
    Ok(())
}
