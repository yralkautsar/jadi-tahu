//! Prints every text the questions can say, one per line. tools/suara reads this to know what to record.

use std::collections::BTreeSet;

use app::quiz::{LEVELS, TEMPLATES_PER_LEVEL, Topic, generate};
use fastrand::Rng;

fn main() {
    let mut texts = BTreeSet::new();

    for topic in Topic::ALL {
        for level in LEVELS {
            for variant in 0..TEMPLATES_PER_LEVEL {
                for seed in 0..4000 {
                    let question = generate(topic, level, variant, &mut Rng::with_seed(seed));
                    texts.insert(question.prompt);
                    texts.insert(question.hint);
                }
            }
        }
    }

    for text in texts {
        println!("{text}");
    }
}
