use app::quiz::{
    Answer, Card, Cell, Group, Interaction, LEVELS, Question, Scene, Subject, TEMPLATES_PER_LEVEL, Topic,
    generate, next_question, words,
};
use fastrand::Rng;

const ROUNDS: u64 = 400;

fn every_question(mut check: impl FnMut(&Question)) {
    for topic in Topic::ALL {
        for level in LEVELS {
            for variant in 0..TEMPLATES_PER_LEVEL {
                for seed in 0..ROUNDS {
                    check(&generate(topic, level, variant, &mut Rng::with_seed(seed)));
                }
            }
        }
    }
}

fn numbers_in(text: &str) -> Vec<usize> {
    text.split(|character: char| !character.is_ascii_digit())
        .filter_map(|part| part.parse().ok())
        .collect()
}

fn chosen_number(question: &Question) -> Option<usize> {
    match &question.interaction {
        Interaction::Choice { cards, correct } => match cards[*correct] {
            Card::Number { value } => Some(value),
            _ => None,
        },
        _ => None,
    }
}

fn target(question: &Question) -> Option<usize> {
    match question.interaction {
        Interaction::Fill { target, .. } => Some(target),
        _ => None,
    }
}

fn visible(groups: &[Group]) -> usize {
    groups.iter().map(|group| group.count - group.leaving).sum()
}

#[test]
fn there_are_two_templates_per_round() {
    let mut templates = std::collections::HashSet::new();
    every_question(|question| {
        templates.insert(question.template.clone());
    });

    assert_eq!(templates.len(), 54);
}

#[test]
fn every_choice_has_three_or_fewer_distinct_cards_and_one_right_answer() {
    every_question(|question| {
        let Interaction::Choice { cards, correct } = &question.interaction else {
            return;
        };

        assert!((2..=3).contains(&cards.len()), "{question:?}");
        assert!(*correct < cards.len());

        for (index, card) in cards.iter().enumerate() {
            assert!(!cards[..index].contains(card), "repeated card in {question:?}");
            assert_eq!(question.is_correct(&Answer::Choice(index)), index == *correct);
        }
    });
}

#[test]
fn every_tray_can_be_solved_and_can_be_overfilled() {
    every_question(|question| match &question.interaction {
        Interaction::Fill {
            have, supply, target, ..
        } => {
            let needed = target - have;

            assert!(needed >= 1 && needed < *supply, "{question:?}");
            assert!(question.is_correct(&Answer::Placed((0..needed).collect())));
            assert!(!question.is_correct(&Answer::Placed((0..needed + 1).collect())));
            assert!(!question.is_correct(&Answer::Placed((0..needed - 1).collect())));
            assert!(!question.is_correct(&Answer::Placed(vec![supply + 1; needed])));
        }
        Interaction::Sort { tokens, .. } => {
            let right: Vec<usize> = (0..tokens.len()).filter(|index| tokens[*index].belongs).collect();

            assert!(right.len() >= 3 && right.len() < tokens.len());
            assert!(question.is_correct(&Answer::Placed(right.clone())));
            assert!(!question.is_correct(&Answer::Placed(right[1..].to_vec())));
            assert!(!question.is_correct(&Answer::Placed((0..tokens.len()).collect())));
        }
        Interaction::Gather { pictures, .. } => {
            let right: Vec<usize> = (0..pictures.len())
                .filter(|index| pictures[*index].belongs)
                .collect();

            assert!(right.len() >= 2 && right.len() < pictures.len());
            assert!(question.is_correct(&Answer::Placed(right.clone())));
            assert!(!question.is_correct(&Answer::Placed(right[1..].to_vec())));
            assert!(!question.is_correct(&Answer::Placed((0..pictures.len()).collect())));
        }
        Interaction::Choice { .. } => {}
    });
}

/// Works out each answer again from the words and the picture, without looking at the key.
#[test]
fn the_key_agrees_with_the_story() {
    every_question(|question| {
        let said = numbers_in(&question.prompt);
        let groups = match &question.scene {
            Scene::Groups { groups } | Scene::Rows { groups } => groups.as_slice(),
            _ => &[],
        };
        let shown = visible(groups);
        let answer = chosen_number(question).or(target(question));

        let expected = match question.template.as_str() {
            "menghitung-1a" | "menghitung-2a" | "menghitung-3a" => Some(shown),
            "menghitung-1b" | "menghitung-2b" | "menghitung-3b" => Some(said[0]),
            "membandingkan-2b" => Some(shown),
            "membandingkan-3a" => Some(said[0] - said[1]),
            "membandingkan-3b" => Some(said[0]),
            "menambah-1a" | "menambah-1b" | "menambah-2a" | "menambah-3a" => Some(said[0] + said[1]),
            "menambah-2b" => Some(said[0]),
            "mengurangi-1a" | "mengurangi-2a" | "mengurangi-3a" | "mengurangi-3b" => Some(said[0] - said[1]),
            "mengurangi-1b" => Some(said[1]),
            "mengurangi-2b" => Some(said[0] - said[1]),
            _ => None,
        };

        if let Some(expected) = expected {
            assert_eq!(answer, Some(expected), "{question:?}");
        }

        if let Interaction::Fill { have, .. } = question.interaction
            && have > 0
        {
            assert!(
                said.contains(&have),
                "the story never mentions the {have} already there: {question:?}"
            );
        }
    });
}

#[test]
fn comparisons_point_at_the_right_group() {
    every_question(|question| {
        let Interaction::Choice { cards, correct } = &question.interaction else {
            return;
        };
        let counts: Vec<usize> = cards
            .iter()
            .filter_map(|card| match card {
                Card::Items { count, .. } => Some(*count),
                _ => None,
            })
            .collect();

        match question.template.as_str() {
            "membandingkan-1a" | "membandingkan-2a" => {
                assert_eq!(Some(&counts[*correct]), counts.iter().max());
                assert_eq!(
                    counts.iter().filter(|count| **count == counts[*correct]).count(),
                    1
                );
            }
            "membandingkan-1b" => assert_eq!(Some(&counts[*correct]), counts.iter().min()),
            "menambah-3b" => {
                for (index, card) in cards.iter().enumerate() {
                    let Card::Pair { left, right, .. } = card else {
                        panic!("{question:?}")
                    };
                    assert_eq!(left + right == 10, index == *correct, "{question:?}");
                }
            }
            _ => {}
        }
    });
}

#[test]
fn patterns_and_number_rows_have_one_continuation() {
    every_question(|question| {
        let Scene::Sequence { cells } = &question.scene else {
            return;
        };
        let Interaction::Choice { cards, correct } = &question.interaction else {
            panic!()
        };

        if question.template == "bentuk-pola-3a" {
            let values: Vec<usize> = cells
                .iter()
                .map(|cell| match cell {
                    Cell::Number { value } => *value,
                    _ => chosen_number(question).unwrap(),
                })
                .collect();
            let step = values[1].abs_diff(values[0]);

            assert!(step == 1 || step == 2);
            assert!(
                values.windows(2).all(|pair| pair[1].abs_diff(pair[0]) == step),
                "{question:?}"
            );
            assert!(values.is_sorted() || values.iter().rev().is_sorted());
            assert!(values.iter().all(|value| (1..=20).contains(value)));

            return;
        }

        // The shortest repeating unit that explains the boxes on screen must also predict the answer.
        let shown = &cells[..cells.len() - 1];
        let period = (1..=3).find(|period| (*period..shown.len()).all(|i| shown[i] == shown[i - period]));
        let predicted = &shown[shown.len() - period.expect("a repeating pattern")];

        let (
            Cell::Shape { shape, color },
            Card::Shape {
                shape: picked,
                color: painted,
                ..
            },
        ) = (predicted, &cards[*correct])
        else {
            panic!("{question:?}")
        };
        assert_eq!((shape, color), (picked, painted));
    });
}

#[test]
fn sentences_stay_short_enough_for_grade_one() {
    every_question(|question| {
        for sentence in question.prompt.split_inclusive(['.', '?']) {
            assert!(sentence.split_whitespace().count() <= 10, "too long: {sentence}");
        }
        assert!(numbers_in(&question.prompt).iter().all(|number| *number <= 20));
    });
}

#[test]
fn a_session_never_repeats_a_question() {
    for topic in Topic::ALL {
        for level in LEVELS {
            for seed in 0..100 {
                let mut rng = Rng::with_seed(seed);
                let mut asked: Vec<Question> = Vec::new();

                for _ in 0..6 {
                    let question = next_question(topic, level, &asked, &mut rng);
                    assert!(
                        !asked.contains(&question),
                        "{topic:?} level {level}: {question:?}"
                    );
                    asked.push(question);
                }
            }
        }
    }
}

const NUMBERS: [&str; 10] = [
    "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
];

fn number_named(word: &str) -> Option<usize> {
    NUMBERS
        .iter()
        .position(|number| *number == word)
        .map(|index| index + 1)
}

/// Finds the answer from what is heard and shown, without looking at the key.
#[test]
fn the_english_key_agrees_with_what_is_heard() {
    every_question(|question| {
        let heard = question.listen.as_deref().unwrap_or_default();
        let plain = heard
            .trim_start_matches("a ")
            .trim_start_matches("an ")
            .trim_end_matches('.');

        match &question.interaction {
            Interaction::Choice { cards, correct } => match (question.template.as_str(), &cards[*correct]) {
                ("animals-1a" | "animals-2a" | "colors-1a" | "colors-2a", Card::Picture { word, .. }) => {
                    assert_eq!(word, heard);
                }
                ("animals-3a", Card::Picture { word, .. }) => {
                    assert!(plain.ends_with(word.as_str()), "{question:?}")
                }
                ("colors-3a" | "describing-animals-1a", Card::Picture { word, .. }) => {
                    assert_eq!(word, plain)
                }
                ("numbers-1a" | "numbers-2a", Card::Number { value }) => {
                    assert_eq!(number_named(heard), Some(*value));
                }
                ("numbers-3a", Card::Items { count, .. }) => {
                    assert_eq!(number_named(heard.split(' ').next().unwrap()), Some(*count));
                }
                ("numbers-3b", Card::Word { text }) => {
                    let Scene::Groups { groups } = &question.scene else {
                        panic!("{question:?}")
                    };
                    assert_eq!(number_named(text), Some(visible(groups)));
                }
                _ => {}
            },
            Interaction::Fill { target, .. } if question.template.starts_with("numbers") => {
                assert_eq!(number_named(heard), Some(*target));
            }
            Interaction::Gather { pictures, .. } => {
                for picture in pictures {
                    match question.template.as_str() {
                        "animals-1b" | "colors-1b" => assert_eq!(picture.belongs, picture.word == heard),
                        "describing-animals-1b" => {
                            assert_eq!(picture.belongs, picture.word.contains(heard))
                        }
                        _ => {}
                    }
                }
            }
            _ => {}
        }
    });
}

#[test]
fn every_english_round_introduces_its_words_first() {
    for topic in Topic::ALL {
        for level in LEVELS {
            let words = words(topic, level);

            assert_eq!(words.is_empty(), topic.subject() == Subject::Matematika);
            assert!(words.len() <= 6);
        }
    }
}

#[test]
fn a_question_saved_before_english_still_loads() {
    let mut saved = serde_json::to_value(generate(Topic::Menghitung, 1, 0, &mut Rng::with_seed(1))).unwrap();
    saved.as_object_mut().unwrap().remove("listen");

    assert_eq!(serde_json::from_value::<Question>(saved).unwrap().listen, None);
}

#[test]
fn questions_saved_with_the_old_scene_name_still_load() {
    let scene: Scene = serde_json::from_value(serde_json::json!({ "kind": "train", "cells": [] })).unwrap();

    assert!(matches!(scene, Scene::Sequence { cells } if cells.is_empty()));
}
