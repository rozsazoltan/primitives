struct Slot {
    public_id: String,
}

fn public_id<E>(lookup: Result<Option<Slot>, E>) -> Result<Option<String>, E> {
    let slot = lookup?;
    Ok(slot.map(|row| row.public_id))
}

fn main() {
    let found = Slot {
        public_id: "s_8".into(),
    };
    assert_eq!(public_id::<()>(Ok(Some(found))), Ok(Some("s_8".into())));
    assert_eq!(public_id::<()>(Ok(None)), Ok(None));
    assert_eq!(public_id(Err("unavailable")), Err("unavailable"));
}
