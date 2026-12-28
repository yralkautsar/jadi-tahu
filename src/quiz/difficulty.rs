use super::LEVELS;

/// Picks the level of the next question in a round. Two answers in a row that needed help bring an
/// easier question, and two first-try answers in a row lead back, never past the round's own level.
pub fn next_level(round: i16, history: &[(i16, bool)]) -> i16 {
    let Some((level, _)) = history.last() else {
        return round;
    };

    let [.., (first_level, first), (second_level, second)] = history else {
        return *level;
    };

    if first_level != second_level || first != second {
        return *level;
    }

    let next = if *second { level + 1 } else { level - 1 };

    next.clamp(*LEVELS.start(), round)
}

#[cfg(test)]
mod tests {
    use super::next_level;

    #[test]
    fn a_round_starts_and_stays_at_its_own_level() {
        assert_eq!(next_level(2, &[]), 2);
        assert_eq!(next_level(2, &[(2, true)]), 2);
        assert_eq!(next_level(2, &[(2, true), (2, true)]), 2);
        assert_eq!(next_level(2, &[(2, true), (2, false)]), 2);
    }

    #[test]
    fn two_struggles_in_a_row_bring_an_easier_question() {
        assert_eq!(next_level(3, &[(3, false), (3, false)]), 2);
        assert_eq!(next_level(1, &[(1, false), (1, false)]), 1);
    }

    #[test]
    fn two_first_tries_lead_back_to_the_round() {
        assert_eq!(next_level(2, &[(2, false), (2, false), (1, true)]), 1);
        assert_eq!(next_level(2, &[(2, false), (2, false), (1, true), (1, true)]), 2);
    }
}
