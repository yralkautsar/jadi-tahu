use fastrand::Rng;

use super::english::{self, Draft};
use super::question::{Card, Cell, Group, Interaction, Item, Question, Scene, Shape, Subject, Token, Topic};

pub fn templates_per_level(topic: Topic) -> usize {
    match topic.subject() {
        Subject::Matematika => 2,
        Subject::BahasaInggris => 3,
    }
}

/// Picks the template this session has used least, and redraws the numbers when the child
/// has already seen the exact question.
pub fn next_question(topic: Topic, level: i16, asked: &[Question], rng: &mut Rng) -> Question {
    let variant = (0..templates_per_level(topic))
        .min_by_key(|variant| {
            let id = template_id(topic, level, *variant);
            asked.iter().filter(|question| question.template == id).count()
        })
        .unwrap_or(0);

    let mut question = generate(topic, level, variant, rng);

    for _ in 0..20 {
        if !asked.iter().any(|seen| is_repeat(seen, &question)) {
            break;
        }

        question = generate(topic, level, variant, rng);
    }

    question
}

pub fn generate(topic: Topic, level: i16, variant: usize, rng: &mut Rng) -> Question {
    let Draft {
        prompt,
        hint,
        listen,
        after,
        scene,
        interaction,
    } = match topic.subject() {
        Subject::Matematika => {
            let (prompt, hint, scene, interaction) = mathematics(topic, level, variant, rng);

            Draft {
                prompt,
                hint,
                listen: None,
                after: None,
                scene,
                interaction,
            }
        }
        Subject::BahasaInggris => english::generate(topic, level, variant, rng),
    };

    Question {
        template: template_id(topic, level, variant),
        prompt,
        hint,
        listen,
        after,
        scene,
        interaction,
    }
}

fn mathematics(topic: Topic, level: i16, variant: usize, rng: &mut Rng) -> Parts {
    match (topic, level, variant) {
        (Topic::Menghitung, 1, 0) => count_few(rng),
        (Topic::Menghitung, 1, _) => fetch_few(rng),
        (Topic::Menghitung, 2, 0) => count_many(rng),
        (Topic::Menghitung, 2, _) => fetch_many(rng),
        (Topic::Menghitung, _, 0) => count_past_ten(rng),
        (Topic::Menghitung, _, _) => fetch_past_ten(rng),
        (Topic::Membandingkan, 1, 0) => who_has_more(rng),
        (Topic::Membandingkan, 1, _) => which_has_fewer(rng),
        (Topic::Membandingkan, 2, 0) => which_has_most(rng),
        (Topic::Membandingkan, 2, _) => one_for_each(rng),
        (Topic::Membandingkan, _, 0) => how_many_more(rng),
        (Topic::Membandingkan, _, _) => make_equal(rng),
        (Topic::Menambah, 1, 0) => swimmers_arrive(rng),
        (Topic::Menambah, 1, _) => add_to_basket(rng),
        (Topic::Menambah, 2, 0) => two_colors(rng),
        (Topic::Menambah, 2, _) => what_is_missing(rng),
        (Topic::Menambah, _, 0) => through_ten(rng),
        (Topic::Menambah, _, _) => pairs_of_ten(rng),
        (Topic::Mengurangi, 1, 0) => balloons_leave(rng),
        (Topic::Mengurangi, 1, _) => give_away(rng),
        (Topic::Mengurangi, 2, 0) => swimmers_leave(rng),
        (Topic::Mengurangi, 2, _) => leave_some(rng),
        (Topic::Mengurangi, _, 0) => how_many_lost(rng),
        (Topic::Mengurangi, _, _) => back_through_ten(rng),
        (Topic::BentukPola, 1, 0) => shape_of_object(rng),
        (Topic::BentukPola, 1, _) => collect_triangles(rng),
        (Topic::BentukPola, 2, 0) => next_in_pattern(rng),
        (Topic::BentukPola, 2, _) => count_sides(rng),
        (_, _, 0) => missing_number(rng),
        (_, _, _) => collect_four_sides(rng),
    }
}

/// The same story about the same picture is a repeat, even with other wrong cards beside the answer.
/// Without a picture, the cards are the question. What is heard counts more than either.
fn is_repeat(seen: &Question, question: &Question) -> bool {
    if question.listen.is_some() || question.after.is_some() {
        return (&seen.prompt, &seen.listen, &seen.scene)
            == (&question.prompt, &question.listen, &question.scene);
    }

    seen.prompt == question.prompt
        && seen.scene == question.scene
        && (question.scene != Scene::None || seen.interaction == question.interaction)
}

type Parts = (String, String, Scene, Interaction);

fn template_id(topic: Topic, level: i16, variant: usize) -> String {
    format!("{}-{level}{}", topic.slug(), ['a', 'b', 'c'][variant])
}

fn count_few(rng: &mut Rng) -> Parts {
    let n = rng.usize(3..=5);

    (
        "Rani memetik apel. Ada berapa apel?".into(),
        "Sentuh apel satu per satu sambil berhitung.".into(),
        groups([group(Item::Apel, n)]),
        numbers(n, &[], rng),
    )
}

fn fetch_few(rng: &mut Rng) -> Parts {
    let n = rng.usize(2..=5);

    (
        format!("Bu Sari mau membeli {n} jeruk. Masukkan ke keranjang."),
        format!("Hitung jeruk di keranjang. Harus ada {n}."),
        Scene::None,
        fill(Item::Jeruk, 0, n + 3, n, "Meja", "Keranjang"),
    )
}

fn count_many(rng: &mut Rng) -> Parts {
    let n = rng.usize(6..=10);

    (
        "Ayam Kakek bertelur. Ada berapa telur?".into(),
        "Sentuh telur satu per satu. Jangan ada yang terlewat.".into(),
        groups([group(Item::Telur, n)]),
        numbers(n, &[], rng),
    )
}

fn fetch_many(rng: &mut Rng) -> Parts {
    let n = rng.usize(6..=10);

    (
        format!("Kelinci mau makan {n} wortel. Taruh di mangkuknya."),
        format!("Hitung wortel di mangkuk. Harus ada {n}."),
        Scene::None,
        fill(Item::Wortel, 0, n + 2, n, "Kebun", "Mangkuk"),
    )
}

fn count_past_ten(rng: &mut Rng) -> Parts {
    let extra = rng.usize(2..=9);

    (
        "Satu kotak berisi 10 telur. Masih ada telur di luar kotak. Berapa semuanya?".into(),
        "Mulai dari 10. Lanjutkan berhitung telur di luar kotak.".into(),
        groups([ten(Item::Telur), group(Item::Telur, extra)]),
        numbers(10 + extra, &[extra], rng),
    )
}

fn fetch_past_ten(rng: &mut Rng) -> Parts {
    let extra = rng.usize(3..=6);
    let n = 10 + extra;

    (
        format!("Kakek butuh {n} jeruk. Di peti sudah ada 10. Masukkan jeruk yang kurang."),
        format!("Sudah ada 10. Lanjutkan berhitung: 11, 12, sampai {n}."),
        Scene::None,
        fill(Item::Jeruk, 10, extra + 3, n, "Meja", "Peti"),
    )
}

fn who_has_more(rng: &mut Rng) -> Parts {
    let less = rng.usize(1..=4);
    let more = less + rng.usize(2..=3);

    (
        "Siapa yang punya balon lebih banyak?".into(),
        "Hitung balon Rani. Lalu hitung balon Dimas.".into(),
        Scene::None,
        pick_items(Item::Balon, &[more, less], &["Rani", "Dimas"], None, rng),
    )
}

fn which_has_fewer(rng: &mut Rng) -> Parts {
    let less = rng.usize(1..=4);
    let more = less + rng.usize(2..=3);

    (
        "Piring mana yang donatnya lebih sedikit?".into(),
        "Lebih sedikit artinya jumlahnya lebih kecil. Hitung dua piring itu.".into(),
        Scene::None,
        pick_items(
            Item::Donat,
            &[less, more],
            &["Piring kiri", "Piring kanan"],
            None,
            rng,
        ),
    )
}

fn which_has_most(rng: &mut Rng) -> Parts {
    let most = rng.usize(7..=9);
    let middle = most - rng.usize(1..=2);
    let least = middle - rng.usize(1..=2);

    (
        "Kolam mana yang ikannya paling banyak?".into(),
        "Ikan besar belum tentu lebih banyak. Hitung satu per satu.".into(),
        Scene::None,
        pick_items(
            Item::Ikan,
            &[most, middle, least],
            &["Kolam 1", "Kolam 2", "Kolam 3"],
            Some(least),
            rng,
        ),
    )
}

fn one_for_each(rng: &mut Rng) -> Parts {
    let cats = rng.usize(4..=7);

    (
        "Setiap kucing dapat 1 ikan. Siapkan ikan yang pas.".into(),
        "Pasangkan satu ikan dengan satu kucing. Tidak boleh lebih, tidak boleh kurang.".into(),
        groups([group(Item::Kucing, cats)]),
        fill(Item::Ikan, 0, cats + 3, cats, "Ember", "Piring kucing"),
    )
}

fn how_many_more(rng: &mut Rng) -> Parts {
    let dimas = rng.usize(3..=6);
    let gap = rng.usize(2..=4);
    let rani = dimas + gap;

    (
        format!("Rani punya {rani} kelereng. Dimas punya {dimas}. Berapa kelebihan kelereng Rani?"),
        "Pasangkan kelereng mereka. Hitung kelereng Rani yang tidak punya pasangan.".into(),
        Scene::Rows {
            groups: vec![
                labeled(Item::Kelereng, rani, "Rani"),
                labeled(Item::Kelereng, dimas, "Dimas"),
            ],
        },
        numbers(gap, &[rani], rng),
    )
}

fn make_equal(rng: &mut Rng) -> Parts {
    let budi = rng.usize(3..=6);
    let gap = rng.usize(2..=4);
    let ayu = budi + gap;

    (
        format!("Ayu punya {ayu} donat. Budi baru punya {budi}. Beri Budi donat supaya sama banyak."),
        format!("Donat Budi harus menjadi {ayu}, sama seperti donat Ayu."),
        groups([labeled(Item::Donat, ayu, "Piring Ayu")]),
        fill(Item::Donat, budi, gap + 3, ayu, "Nampan", "Piring Budi"),
    )
}

fn swimmers_arrive(rng: &mut Rng) -> Parts {
    let (item, name) = swimmer(rng);
    let sum = rng.usize(3..=5);
    let first = rng.usize(1..sum);
    let second = sum - first;

    (
        format!("Ada {first} {name} di kolam. Datang {second} {name} lagi. Sekarang ada berapa {name}?"),
        format!("Hitung semua {name}, yang pertama dan yang baru datang."),
        groups([
            labeled(item, first, "Di kolam"),
            labeled(item, second, "Baru datang"),
        ]),
        numbers(sum, &[first, second], rng),
    )
}

fn add_to_basket(rng: &mut Rng) -> Parts {
    let sum = rng.usize(3..=5);
    let have = rng.usize(1..sum);
    let more = sum - have;

    (
        format!("Di keranjang ada {have} apel. Kakek memberi {more} apel lagi. Masukkan apel dari Kakek."),
        format!("Masukkan {more} apel saja. Yang {have} sudah ada di keranjang."),
        Scene::None,
        fill(Item::Apel, have, more + 3, sum, "Dari Kakek", "Keranjang"),
    )
}

fn two_colors(rng: &mut Rng) -> Parts {
    let sum = rng.usize(6..=10);
    let red = rng.usize(2..=sum - 2);
    let blue = sum - red;

    (
        format!("Bimo punya {red} bola merah dan {blue} bola biru. Berapa semua bolanya?"),
        format!("Mulai dari {red}. Lanjutkan berhitung bola biru satu per satu."),
        groups([group(Item::Bola, red), group(Item::BolaBiru, blue)]),
        numbers(sum, &[red, blue], rng),
    )
}

fn what_is_missing(rng: &mut Rng) -> Parts {
    let need = rng.usize(6..=10);
    let have = rng.usize(need - 4..=need - 2);

    (
        format!("Ibu perlu {need} telur. Di mangkuk baru ada {have}. Masukkan telur yang kurang."),
        format!("Sudah ada {have}. Terus tambah sampai {need}."),
        Scene::None,
        fill(Item::Telur, have, need - have + 3, need, "Kulkas", "Mangkuk"),
    )
}

fn through_ten(rng: &mut Rng) -> Parts {
    let rani = rng.usize(7..=9);
    let to_ten = 10 - rani;
    let gift = rng.usize(to_ten + 1..=9);
    let rest = gift - to_ten;

    (
        format!(
            "Rani punya {rani} kelereng. Dimas memberi {gift} kelereng. Sekarang kelereng Rani ada berapa?"
        ),
        format!("Buat 10 dulu. {rani} ditambah {to_ten} jadi 10. Masih ada {rest} lagi."),
        groups([
            labeled(Item::Kelereng, rani, "Rani"),
            labeled(Item::Kelereng, gift, "Dari Dimas"),
        ]),
        numbers(rani + gift, &[10], rng),
    )
}

fn pairs_of_ten(rng: &mut Rng) -> Parts {
    let left = rng.usize(3..=7);
    let (wrong_a, wrong_b) = if rng.bool() { (9, 11) } else { (8, 9) };
    let left_a = rng.usize(3..=6);
    let left_b = rng.usize(3..=6);
    let mut pairs = [
        (left, 10 - left, true),
        (left_a, wrong_a - left_a, false),
        (left_b, wrong_b - left_b, false),
    ];
    rng.shuffle(&mut pairs);

    (
        "Rani butuh 10 jeruk. Dua keranjang mana yang kalau digabung pas 10?".into(),
        "Hitung isi dua keranjang itu bersama-sama. Cari yang jumlahnya 10.".into(),
        Scene::None,
        Interaction::Choice {
            correct: pairs.iter().position(|pair| pair.2).unwrap_or(0),
            cards: pairs
                .iter()
                .map(|(left, right, _)| Card::Pair {
                    item: Item::Jeruk,
                    left: *left,
                    right: *right,
                })
                .collect(),
        },
    )
}

fn balloons_leave(rng: &mut Rng) -> Parts {
    let all = rng.usize(3..=5);
    let gone = rng.usize(1..all);

    (
        format!("Ada {all} balon. {gone} balon terbang. Tinggal berapa balon?"),
        "Hitung balon yang masih terikat.".into(),
        groups([Group {
            leaving: gone,
            ..group(Item::Balon, all)
        }]),
        numbers(all - gone, &[all], rng),
    )
}

fn give_away(rng: &mut Rng) -> Parts {
    let all = rng.usize(4..=6);
    let give = rng.usize(1..=all - 2);

    (
        format!("Kakak punya {all} donat. Adik minta {give}. Pindahkan ke piring Adik."),
        format!("Piring Adik harus berisi {give} donat."),
        Scene::None,
        fill(Item::Donat, 0, all, give, "Piring Kakak", "Piring Adik"),
    )
}

fn swimmers_leave(rng: &mut Rng) -> Parts {
    let (item, name) = swimmer(rng);
    let all = rng.usize(6..=10);
    let gone = rng.usize(2..=all - 3);

    (
        format!("Ada {all} {name} di kolam. {gone} {name} naik ke darat. Berapa yang masih di kolam?"),
        format!("Sentuh {gone} {name} yang naik ke darat. Lalu hitung {name} yang belum disentuh."),
        groups([group(item, all)]),
        numbers(all - gone, &[all, gone], rng),
    )
}

fn leave_some(rng: &mut Rng) -> Parts {
    let all = rng.usize(6..=10);
    let stay = rng.usize(3..=all - 2);

    (
        format!("Ada {all} ikan di ember. Sisakan {stay} ikan. Pindahkan yang lain ke kolam."),
        format!("Ikan di ember harus tinggal {stay}. Hitung ikan yang masih di ember."),
        Scene::None,
        fill(Item::Ikan, 0, all, all - stay, "Ember", "Kolam"),
    )
}

fn how_many_lost(rng: &mut Rng) -> Parts {
    let before = rng.usize(11..=16);
    let lost = rng.usize(2..=5);
    let now = before - lost;

    (
        format!("Tadi ada {before} kelereng. Sekarang tinggal {now}. Berapa kelereng yang hilang?"),
        format!("Mulai dari {now}. Hitung maju sampai {before}. Berapa langkah?"),
        groups([labeled(Item::Kelereng, now, "Sekarang")]),
        numbers(lost, &[now], rng),
    )
}

fn back_through_ten(rng: &mut Rng) -> Parts {
    let extra = rng.usize(1..=5);
    let eaten = rng.usize(extra + 1..=extra + 4);
    let all = 10 + extra;
    let rest = eaten - extra;

    (
        format!("Ibu membuat {all} donat. Keluarga makan {eaten} donat. Sisa berapa donat?"),
        format!("Makan {extra} donat dulu, jadi tinggal 10. Lalu makan {rest} lagi."),
        groups([ten(Item::Donat), group(Item::Donat, extra)]),
        numbers(all - eaten, &[10], rng),
    )
}

fn shape_of_object(rng: &mut Rng) -> Parts {
    let objects = [
        (
            "jam",
            "Jam dinding",
            Shape::Lingkaran,
            "Ikuti pinggir jam dengan jarimu. Apakah ada sudutnya?",
        ),
        (
            "roda",
            "Roda",
            Shape::Lingkaran,
            "Ikuti pinggir roda dengan jarimu. Apakah ada sudutnya?",
        ),
        (
            "pizza",
            "Potongan pizza",
            Shape::Segitiga,
            "Hitung sudut potongan pizza. Cari bentuk yang sudutnya sama banyak.",
        ),
        (
            "tenda",
            "Tenda",
            Shape::Segitiga,
            "Hitung sudut tenda. Cari bentuk yang sudutnya sama banyak.",
        ),
        (
            "ubin",
            "Ubin lantai",
            Shape::Persegi,
            "Hitung sisi ubin. Semua sisinya sama panjang.",
        ),
    ];
    let (name, spoken, answer, hint) = objects[rng.usize(..objects.len())];
    let mut shapes = [
        (Shape::Lingkaran, "Lingkaran"),
        (Shape::Segitiga, "Segitiga"),
        (Shape::Persegi, "Persegi"),
    ];
    rng.shuffle(&mut shapes);

    (
        format!("{spoken} ini bentuknya seperti apa?"),
        hint.into(),
        Scene::Object { name: name.into() },
        Interaction::Choice {
            correct: shapes.iter().position(|(shape, _)| *shape == answer).unwrap_or(0),
            cards: shapes
                .iter()
                .enumerate()
                .map(|(color, (shape, label))| Card::Shape {
                    shape: *shape,
                    color,
                    label: Some((*label).into()),
                    small: false,
                })
                .collect(),
        },
    )
}

fn collect_triangles(rng: &mut Rng) -> Parts {
    let wanted = rng.usize(3..=4);

    (
        "Masukkan semua segitiga ke kotak.".into(),
        "Segitiga punya 3 sisi. Warna dan besarnya boleh berbeda.".into(),
        Scene::None,
        sort(
            wanted,
            &[Shape::Segitiga],
            &[Shape::Lingkaran, Shape::Persegi, Shape::PersegiPanjang],
            rng,
        ),
    )
}

fn next_in_pattern(rng: &mut Rng) -> Parts {
    let units: [&[usize]; 4] = [&[0, 1], &[0, 1, 1], &[0, 0, 1], &[0, 1, 2]];
    let unit = units[rng.usize(..units.len())];
    let mut looks = [(Shape::Lingkaran, 0), (Shape::Segitiga, 1), (Shape::Persegi, 2)];
    rng.shuffle(&mut looks);

    let shown = unit.len() * 2 + rng.usize(..unit.len());
    let look = |position: usize| looks[unit[position % unit.len()]];
    let answer = look(shown);

    let mut cells: Vec<Cell> = (0..shown)
        .map(look)
        .map(|(shape, color)| Cell::Shape { shape, color })
        .collect();
    cells.push(Cell::Blank);

    let mut options = looks;
    rng.shuffle(&mut options);

    (
        "Gambar ini punya pola. Berikutnya yang mana?".into(),
        "Sebutkan gambarnya dari awal. Bagian mana yang berulang?".into(),
        Scene::Sequence { cells },
        Interaction::Choice {
            correct: options.iter().position(|option| *option == answer).unwrap_or(0),
            cards: options
                .iter()
                .map(|(shape, color)| Card::Shape {
                    shape: *shape,
                    color: *color,
                    label: None,
                    small: false,
                })
                .collect(),
        },
    )
}

fn count_sides(rng: &mut Rng) -> Parts {
    let shapes = [
        Shape::Segitiga,
        Shape::Persegi,
        Shape::PersegiPanjang,
        Shape::SegiLima,
    ];
    let shape = shapes[rng.usize(..shapes.len())];

    (
        "Bentuk ini punya berapa sisi?".into(),
        "Ikuti pinggirnya dengan jarimu. Hitung setiap garis lurus.".into(),
        Scene::Shape { shape, color: None },
        numbers(shape.sides(), &[], rng),
    )
}

fn missing_number(rng: &mut Rng) -> Parts {
    let step = rng.usize(1..=2);
    let start = rng.usize(1..=20 - step * 4);
    let mut values: Vec<usize> = (0..5).map(|index| start + step * index).collect();

    if rng.bool() {
        values.reverse();
    }

    let blank = rng.usize(1..=3);
    let answer = values[blank];
    // Positions 0-1 or 3-4 always stay visible together.
    let (from, to) = if blank == 1 {
        (values[2], values[3])
    } else {
        (values[0], values[1])
    };
    let change = if to > from { "bertambah" } else { "berkurang" };

    (
        "Angka ini berurutan. Angka berapa yang hilang?".into(),
        format!("Dari {from} ke {to} {change} {step}. Angka lain juga begitu."),
        Scene::Sequence {
            cells: values
                .iter()
                .enumerate()
                .map(|(index, value)| {
                    if index == blank {
                        Cell::Blank
                    } else {
                        Cell::Number { value: *value }
                    }
                })
                .collect(),
        },
        numbers(answer, &[], rng),
    )
}

fn collect_four_sides(rng: &mut Rng) -> Parts {
    let wanted = rng.usize(3..=4);

    (
        "Masukkan semua bentuk yang punya 4 sisi.".into(),
        "Hitung sisi setiap bentuk. Ambil yang sisinya ada 4.".into(),
        Scene::None,
        sort(
            wanted,
            &[Shape::Persegi, Shape::PersegiPanjang],
            &[Shape::Segitiga, Shape::Lingkaran, Shape::SegiLima],
            rng,
        ),
    )
}

fn swimmer(rng: &mut Rng) -> (Item, &'static str) {
    if rng.bool() {
        (Item::Kapibara, "kapibara")
    } else {
        (Item::Bebek, "bebek")
    }
}

fn group(item: Item, count: usize) -> Group {
    Group {
        item,
        count,
        label: None,
        leaving: 0,
        boxed: false,
    }
}

fn labeled(item: Item, count: usize, label: &str) -> Group {
    Group {
        label: Some(label.into()),
        ..group(item, count)
    }
}

fn ten(item: Item) -> Group {
    Group {
        boxed: true,
        ..group(item, 10)
    }
}

fn groups<const N: usize>(groups: [Group; N]) -> Scene {
    Scene::Groups {
        groups: groups.into(),
    }
}

fn fill(item: Item, have: usize, supply: usize, target: usize, from: &str, into: &str) -> Interaction {
    Interaction::Fill {
        item,
        have,
        supply,
        target,
        from: from.into(),
        into: into.into(),
    }
}

/// Three number cards in ascending order. `tempting` holds mistakes a child is likely to make,
/// and the neighbours of the answer fill the rest.
fn numbers(answer: usize, tempting: &[usize], rng: &mut Rng) -> Interaction {
    let mut near = vec![answer + 1, answer + 2];
    near.extend((1..=2).filter(|gap| answer > *gap).map(|gap| answer - gap));
    rng.shuffle(&mut near);

    let mut options = vec![answer];
    let trap = tempting.get(rng.usize(..tempting.len().max(1))).copied();

    for candidate in trap.into_iter().chain(near) {
        if options.len() < 3 && !options.contains(&candidate) {
            options.push(candidate);
        }
    }

    options.sort_unstable();

    Interaction::Choice {
        correct: options.iter().position(|value| *value == answer).unwrap_or(0),
        cards: options.into_iter().map(|value| Card::Number { value }).collect(),
    }
}

/// The first count is the answer. The group of `large` items is drawn bigger, so size can't stand in for number.
fn pick_items(
    item: Item,
    counts: &[usize],
    labels: &[&str],
    large: Option<usize>,
    rng: &mut Rng,
) -> Interaction {
    let answer = counts[0];
    let mut counts = counts.to_vec();
    rng.shuffle(&mut counts);

    Interaction::Choice {
        correct: counts.iter().position(|count| *count == answer).unwrap_or(0),
        cards: counts
            .iter()
            .zip(labels)
            .map(|(count, label)| Card::Items {
                item,
                count: *count,
                label: (*label).into(),
                large: large == Some(*count),
            })
            .collect(),
    }
}

fn sort(wanted: usize, belonging: &[Shape], others: &[Shape], rng: &mut Rng) -> Interaction {
    let mut tokens: Vec<Token> = (0..7)
        .map(|index| {
            let belongs = index < wanted;
            let shapes = if belongs { belonging } else { others };

            Token {
                shape: shapes[index % shapes.len()],
                color: rng.usize(..4),
                size: rng.usize(..3),
                turn: [-20, -10, 0, 12, 25][rng.usize(..5)],
                belongs,
            }
        })
        .collect();
    rng.shuffle(&mut tokens);

    Interaction::Sort {
        tokens,
        into: "Kotak".into(),
    }
}
