use fastrand::Rng;

use super::{
    Draft, Phrase, Talk, Unfinished, Word, arrange, choose, draw, find_meaning, finish, hear, meet,
    picture_card, plain, say, talk,
};
use crate::quiz::question::{Scene, Thing};

const TIMES: [(Thing, &str, &str, &str); 4] = [
    (
        Thing::Morning,
        "Good morning!",
        "selamat pagi",
        "Matahari baru terbit.",
    ),
    (
        Thing::Afternoon,
        "Good afternoon!",
        "selamat siang",
        "Matahari ada di atas.",
    ),
    (
        Thing::Evening,
        "Good evening!",
        "selamat malam",
        "Hari sudah gelap dan kita bertemu orang.",
    ),
    (
        Thing::Night,
        "Good night!",
        "selamat tidur",
        "Anak itu mau tidur.",
    ),
];

const PHRASES: [Phrase; 7] = [
    ("Hello!", "Halo!", "Ini diucapkan saat baru bertemu."),
    ("Goodbye!", "Sampai jumpa!", "Ini diucapkan saat mau berpisah."),
    (
        "Thank you!",
        "Terima kasih!",
        "Ini diucapkan setelah diberi sesuatu.",
    ),
    ("I'm sorry!", "Maaf!", "Ini diucapkan setelah berbuat salah."),
    (
        "Please help me.",
        "Tolong bantu aku.",
        "Ini diucapkan saat butuh bantuan.",
    ),
    (
        "See you tomorrow!",
        "Sampai besok!",
        "Ini diucapkan kalau besok bertemu lagi.",
    ),
    (
        "Good luck!",
        "Semoga berhasil!",
        "Ini diucapkan sebelum teman lomba.",
    ),
];

const MORE_PHRASES: [Phrase; 7] = [
    (
        "Excuse me!",
        "Permisi!",
        "Ini diucapkan saat mau lewat di depan orang.",
    ),
    ("You're welcome!", "Sama-sama!", "Ini balasan untuk terima kasih."),
    ("How are you?", "Apa kabar?", "Kalimat ini menanyakan kabar."),
    (
        "I'm fine, thank you.",
        "Aku baik, terima kasih.",
        "Kalimat ini menjawab pertanyaan tentang kabar.",
    ),
    (
        "Have a nice day!",
        "Semoga harimu menyenangkan!",
        "Ini harapan baik untuk hari ini.",
    ),
    (
        "See you later!",
        "Sampai nanti!",
        "Ini diucapkan kalau sebentar lagi bertemu.",
    ),
    ("That's okay.", "Tidak apa-apa.", "Ini balasan untuk kata maaf."),
];

const SITUATIONS: [(&str, &str, [&str; 2], &str); 8] = [
    (
        "Nenek memberimu kue. Kamu bilang apa?",
        "Thank you!",
        ["Goodbye!", "I'm sorry!"],
        "terima kasih",
    ),
    (
        "Kamu menumpahkan minuman teman. Kamu bilang apa?",
        "I'm sorry!",
        ["Good morning!", "You're welcome!"],
        "maaf",
    ),
    (
        "Pulang sekolah, kamu berpisah dengan teman. Kamu bilang apa?",
        "See you tomorrow!",
        ["Good morning!", "Excuse me!"],
        "sampai besok",
    ),
    (
        "Kamu mau lewat di depan orang. Kamu bilang apa?",
        "Excuse me!",
        ["Good night!", "Thank you!"],
        "permisi",
    ),
    (
        "Temanmu bilang terima kasih. Kamu jawab apa?",
        "You're welcome!",
        ["I'm sorry!", "Hello!"],
        "sama-sama",
    ),
    (
        "Kamu bertemu Bu Guru di pagi hari. Kamu bilang apa?",
        "Good morning!",
        ["Good night!", "See you later!"],
        "selamat pagi",
    ),
    (
        "Kamu mau tidur. Kamu bilang apa ke Ibu?",
        "Good night!",
        ["Good morning!", "Excuse me!"],
        "selamat tidur",
    ),
    (
        "Temanmu mau ikut lomba. Kamu bilang apa?",
        "Good luck!",
        ["Good night!", "I'm sorry!"],
        "semoga berhasil",
    ),
];

const REPLIES: [Talk; 6] = [
    Talk {
        lines: &[(Thing::Rani, Some("How are you?")), (Thing::Budi, None)],
        answer: "I'm fine, thank you.",
        wrong: ["I am seven years old.", "Good night!"],
        hint: "Rani menanyakan kabar. Cari yang artinya aku baik.",
    },
    Talk {
        lines: &[(Thing::Sari, Some("Thank you!")), (Thing::Dimas, None)],
        answer: "You're welcome!",
        wrong: ["I'm sorry!", "Good morning!"],
        hint: "Sari berterima kasih. Cari yang artinya sama-sama.",
    },
    Talk {
        lines: &[(Thing::Dimas, Some("I'm sorry!")), (Thing::Rani, None)],
        answer: "That's okay.",
        wrong: ["Thank you!", "Good night!"],
        hint: "Dimas minta maaf. Cari yang artinya tidak apa-apa.",
    },
    Talk {
        lines: &[
            (Thing::Budi, Some("Goodbye! See you tomorrow!")),
            (Thing::Sari, None),
        ],
        answer: "See you!",
        wrong: ["Hello!", "I'm sorry!"],
        hint: "Budi mau pulang. Cari yang artinya sampai bertemu lagi.",
    },
    Talk {
        lines: &[(Thing::Rani, Some("Have a nice day!")), (Thing::Dimas, None)],
        answer: "Thank you! You too!",
        wrong: ["I'm sorry!", "Good night!"],
        hint: "Rani memberi harapan baik. Berterima kasih, lalu balas.",
    },
    Talk {
        lines: &[(Thing::Sari, Some("Happy birthday, Budi!")), (Thing::Budi, None)],
        answer: "Thank you!",
        wrong: ["Goodbye!", "Excuse me!"],
        hint: "Sari mengucapkan selamat ulang tahun. Budi harus berterima kasih.",
    },
];

const CONVERSATIONS: [Talk; 6] = [
    Talk {
        lines: &[
            (Thing::Rani, Some("Hello, Budi! How are you?")),
            (Thing::Budi, Some("I'm fine, thank you. And you?")),
            (Thing::Rani, None),
        ],
        answer: "I'm fine, too.",
        wrong: ["You're welcome!", "Goodbye!"],
        hint: "Budi balik bertanya kabar Rani. Rani juga baik.",
    },
    Talk {
        lines: &[
            (Thing::Dimas, Some("This is for you.")),
            (Thing::Sari, Some("Thank you very much!")),
            (Thing::Dimas, None),
        ],
        answer: "You're welcome!",
        wrong: ["I'm sorry!", "Good morning!"],
        hint: "Sari berterima kasih. Cari yang artinya sama-sama.",
    },
    Talk {
        lines: &[
            (Thing::Budi, Some("It is late. I am going to bed.")),
            (Thing::Mother, None),
        ],
        answer: "Good night! Sleep well!",
        wrong: ["Good morning! Wake up!", "Nice to meet you!"],
        hint: "Budi mau tidur. Cari yang artinya selamat tidur.",
    },
    Talk {
        lines: &[
            (Thing::Sari, Some("Goodbye, Rani!")),
            (Thing::Rani, Some("Goodbye, Sari!")),
            (Thing::Sari, None),
        ],
        answer: "See you tomorrow!",
        wrong: ["Good morning!", "How are you?"],
        hint: "Mereka mau berpisah. Cari yang artinya sampai besok.",
    },
    Talk {
        lines: &[
            (Thing::Rani, Some("Excuse me. Can you help me, please?")),
            (Thing::Dimas, None),
        ],
        answer: "Yes, of course!",
        wrong: ["Good night!", "I am eight years old."],
        hint: "Rani minta tolong. Cari yang artinya ya, tentu saja.",
    },
    Talk {
        lines: &[
            (Thing::Budi, Some("I'm sorry, I am late.")),
            (Thing::Grandmother, None),
        ],
        answer: "That's okay. Come in!",
        wrong: ["Good luck! Goodbye!", "Happy birthday!"],
        hint: "Budi minta maaf. Nenek tidak marah dan menyuruh masuk.",
    },
];

const SENTENCES: [(Thing, &str, &str); 6] = [
    (Thing::Rani, "How are you today?", "apa kabarmu hari ini"),
    (Thing::Budi, "I am fine, thank you.", "aku baik, terima kasih"),
    (Thing::Sari, "See you tomorrow, Rani!", "sampai besok, Rani"),
    (Thing::Dimas, "Have a nice day!", "semoga harimu menyenangkan"),
    (Thing::Rani, "Thank you very much!", "terima kasih banyak"),
    (Thing::Budi, "Can you help me, please?", "bisa tolong bantu aku"),
];

const UNFINISHED: [Unfinished; 6] = [
    Unfinished {
        start: "Goodbye! See you",
        end: "tomorrow",
        wrong: ["hello", "sorry"],
        meaning: "sampai jumpa besok",
    },
    Unfinished {
        start: "Thank you very",
        end: "much",
        wrong: ["day", "night"],
        meaning: "terima kasih banyak",
    },
    Unfinished {
        start: "Have a nice",
        end: "day",
        wrong: ["sorry", "hello"],
        meaning: "semoga harimu menyenangkan",
    },
    Unfinished {
        start: "I am fine, thank",
        end: "you",
        wrong: ["day", "night"],
        meaning: "aku baik, terima kasih",
    },
    Unfinished {
        start: "It is time for bed. Good",
        end: "night",
        wrong: ["morning", "luck"],
        meaning: "sudah waktunya tidur, selamat tidur",
    },
    Unfinished {
        start: "The sun is up! Good",
        end: "morning",
        wrong: ["night", "evening"],
        meaning: "matahari sudah terbit, selamat pagi",
    },
];

pub fn words(level: i16) -> Vec<Word> {
    match level {
        1 => vec![
            meet("Good morning!", "Selamat pagi!", Thing::Morning),
            meet("Good afternoon!", "Selamat siang!", Thing::Afternoon),
            meet("Good evening!", "Selamat malam!", Thing::Evening),
            meet("Good night!", "Selamat tidur!", Thing::Night),
            meet("Goodbye!", "Sampai jumpa!", Thing::Budi),
            meet("Thank you!", "Terima kasih!", Thing::Rani),
        ],
        2 => vec![
            meet("I'm sorry!", "Maaf!", Thing::Dimas),
            meet("Excuse me!", "Permisi!", Thing::Sari),
            meet("You're welcome!", "Sama-sama!", Thing::Rani),
            meet("How are you?", "Apa kabar?", Thing::Budi),
            meet("That's okay.", "Tidak apa-apa.", Thing::Grandmother),
            meet("Have a nice day!", "Semoga harimu menyenangkan!", Thing::Sari),
        ],
        _ => vec![
            meet("I'm fine, too.", "Aku juga baik.", Thing::Rani),
            meet("Sleep well!", "Tidur yang nyenyak!", Thing::Night),
            meet("Yes, of course!", "Ya, tentu saja!", Thing::Dimas),
            meet("Come in!", "Silakan masuk!", Thing::Grandmother),
        ],
    }
}

pub fn generate(level: i16, variant: usize, rng: &mut Rng) -> Draft {
    match (level, variant) {
        (1, 0) => hear_time(rng),
        (1, 1) => greet_at(rng),
        (1, _) => find_meaning(&PHRASES, rng),
        (2, 0) => {
            let (prompt, answer, wrong, meaning) = SITUATIONS[rng.usize(..SITUATIONS.len())];
            say(
                prompt,
                Scene::None,
                answer,
                wrong,
                format!("Cari yang artinya {meaning}."),
                rng,
            )
        }
        (2, 1) => talk("Dengarkan. Apa balasan yang cocok?", &REPLIES, rng),
        (2, _) => find_meaning(&MORE_PHRASES, rng),
        (_, 0) => {
            let (kid, sentence, meaning) = SENTENCES[rng.usize(..SENTENCES.len())];
            arrange(sentence, meaning, Scene::Picture { picture: plain(kid) }, rng)
        }
        (_, 1) => finish(&UNFINISHED, rng),
        (_, _) => talk(
            "Dengarkan percakapan ini. Apa kalimat berikutnya?",
            &CONVERSATIONS,
            rng,
        ),
    }
}

fn hear_time(rng: &mut Rng) -> Draft {
    let [(answer, english, meaning, _), others @ ..] = draw::<_, 4>(&TIMES, rng);

    hear(
        "Dengarkan. Kapan ini diucapkan?",
        english,
        format!("Artinya {meaning}."),
        choose(
            picture_card(plain(answer), english),
            others.map(|(thing, english, ..)| picture_card(plain(thing), english)),
            rng,
        ),
    )
}

fn greet_at(rng: &mut Rng) -> Draft {
    let [(thing, english, meaning, clue), others @ ..] = draw::<_, 3>(&TIMES, rng);

    say(
        "Lihat gambarnya. Kamu bilang apa?",
        Scene::Picture {
            picture: plain(thing),
        },
        english,
        others.map(|(_, english, ..)| english),
        format!("{clue} Cari yang artinya {meaning}."),
        rng,
    )
}
