//! Prints every text the questions can say, one per line. English texts start with `en:`. tools/suara reads this to know what to record.

use std::collections::BTreeSet;

use app::quiz::{LEVELS, Topic, generate, templates_per_level, words};
use fastrand::Rng;

fn main() {
    let mut texts = BTreeSet::new();

    for topic in Topic::playable() {
        for level in LEVELS {
            for word in words(topic, level) {
                texts.insert(format!("en:{}", word.english));
                texts.insert(word.meaning);
            }

            for variant in 0..templates_per_level(topic) {
                for seed in 0..4000 {
                    let question = generate(topic, level, variant, &mut Rng::with_seed(seed));
                    texts.extend(question.english().iter().map(|text| format!("en:{text}")));
                    texts.extend(question.indonesian());
                }
            }
        }
    }

    for text in texts {
        println!("{text}");
    }
}
