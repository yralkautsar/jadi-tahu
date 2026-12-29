use std::path::Path;

use app::quiz::{LEVELS, TEMPLATES_PER_LEVEL, Topic, generate};
use fastrand::Rng;

/// FNV-1a, the same as `clipName` in resources/js/lib/speech.ts.
fn clip_name(text: &str) -> String {
    let hash = text.bytes().fold(0x811c_9dc5_u32, |hash, byte| {
        (hash ^ u32::from(byte)).wrapping_mul(0x0100_0193)
    });

    format!("{hash:08x}")
}

#[test]
fn every_question_and_hint_is_recorded() {
    let speech = include_str!("../resources/js/lib/speech.ts");
    let voice = speech
        .split('\'')
        .nth(1)
        .expect("speech.ts starts with the folder of the voice");
    let folder = Path::new(env!("CARGO_MANIFEST_DIR")).join(format!("public{voice}"));

    for topic in Topic::ALL {
        for level in LEVELS {
            for variant in 0..TEMPLATES_PER_LEVEL {
                for seed in 10_000..11_000 {
                    let question = generate(topic, level, variant, &mut Rng::with_seed(seed));

                    for text in [question.prompt, question.hint] {
                        let clip = folder.join(clip_name(&text)).with_extension("mp3");
                        assert!(clip.exists(), "not recorded, see tools/suara/README.md: {text}");
                    }
                }
            }
        }
    }
}
