use std::collections::BTreeSet;
use std::path::Path;

use app::quiz::{LEVELS, TEMPLATES_PER_LEVEL, Topic, generate, words};
use fastrand::Rng;

/// FNV-1a, the same as `clipName` in resources/js/lib/speech.ts.
fn clip_name(text: &str) -> String {
    let hash = text.bytes().fold(0x811c_9dc5_u32, |hash, byte| {
        (hash ^ u32::from(byte)).wrapping_mul(0x0100_0193)
    });

    format!("{hash:08x}")
}

#[test]
fn everything_a_question_says_is_recorded() {
    let speech = include_str!("../resources/js/lib/speech.ts");
    let voice = speech
        .split('\'')
        .nth(1)
        .expect("speech.ts starts with the folder of the voice");
    let folder = Path::new(env!("CARGO_MANIFEST_DIR")).join(format!("public{voice}"));

    let mut texts = BTreeSet::new();

    for topic in Topic::ALL {
        for level in LEVELS {
            for word in words(topic, level) {
                texts.insert(format!("en:{}", word.english));
                texts.insert(word.meaning);
            }

            for variant in 0..TEMPLATES_PER_LEVEL {
                for seed in 10_000..11_000 {
                    let question = generate(topic, level, variant, &mut Rng::with_seed(seed));

                    texts.extend(question.english().iter().map(|text| format!("en:{text}")));
                    texts.insert(question.prompt);
                    texts.insert(question.hint);
                }
            }
        }
    }

    for text in texts {
        let sentences: Vec<&str> = if text.starts_with("en:") {
            vec![&text]
        } else {
            text.split_inclusive(['.', '!', '?']).map(str::trim).collect()
        };

        for sentence in sentences {
            let clip = folder.join(clip_name(sentence)).with_extension("mp3");
            assert!(
                clip.exists(),
                "not recorded, see tools/suara/README.md: {sentence}"
            );
        }
    }
}
