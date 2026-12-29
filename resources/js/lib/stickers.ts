import type { TopicSlug } from '@/types';

export type AnimalName =
    | 'kapibara'
    | 'gurita'
    | 'kupu_kupu'
    | 'gajah'
    | 'jerapah'
    | 'paus_biru'
    | 'penguin'
    | 'orang_utan'
    | 'penyu'
    | 'burung_hantu'
    | 'kelelawar'
    | 'komodo'
    | 'bunglon'
    | 'landak'
    | 'zebra';

export type FoodName =
    | 'pisang'
    | 'apel'
    | 'stroberi'
    | 'wortel'
    | 'jagung'
    | 'tomat'
    | 'roti'
    | 'madu'
    | 'tahu'
    | 'kelapa'
    | 'nanas'
    | 'semangka';

export type StickerPicture = AnimalName | FoodName;

export interface Sticker {
    picture: StickerPicture;
    name: string;
    /** The Indonesian name, when `name` is English. */
    meaning?: string;
    fact: string;
}

/** One sticker per round, in order. The three pictures of a topic share its place in lib/places.ts. The source of every fact is in docs/stiker.md. */
export const STICKERS: Record<TopicSlug, [Sticker, Sticker, Sticker]> = {
    menghitung: [
        {
            picture: 'kapibara',
            name: 'Kapibara',
            fact: 'Kapibara masih saudara tikus, tetapi badannya paling besar. Kakinya berselaput, jadi dia jago berenang.',
        },
        {
            picture: 'penguin',
            name: 'Penguin',
            fact: 'Penguin burung yang tidak bisa terbang. Sayapnya dipakai untuk berenang.',
        },
        {
            picture: 'komodo',
            name: 'Komodo',
            fact: 'Komodo kadal paling besar di dunia. Dia mencium bau dengan lidahnya yang kuning.',
        },
    ],
    membandingkan: [
        {
            picture: 'gajah',
            name: 'Gajah',
            fact: 'Belalai gajah adalah hidungnya. Belalai itu juga dipakai untuk mengambil makanan.',
        },
        {
            picture: 'jerapah',
            name: 'Jerapah',
            fact: 'Jerapah hewan darat yang paling tinggi. Lidahnya panjang dan warnanya gelap.',
        },
        {
            picture: 'zebra',
            name: 'Zebra',
            fact: 'Zebra punya garis hitam dan putih. Tidak ada dua zebra yang garisnya sama persis.',
        },
    ],
    menambah: [
        {
            picture: 'orang_utan',
            name: 'Orang utan',
            fact: 'Rambut orang utan cokelat kemerahan. Hampir setiap malam dia membuat sarang baru di pohon.',
        },
        {
            picture: 'kupu_kupu',
            name: 'Kupu-kupu',
            fact: 'Kupu-kupu mencicipi dengan kakinya. Saat hinggap di daun, dia langsung tahu rasanya.',
        },
        {
            picture: 'bunglon',
            name: 'Bunglon',
            fact: 'Mata kiri dan mata kanan bunglon bisa melihat ke arah berbeda. Lidahnya panjang dan lengket.',
        },
    ],
    mengurangi: [
        {
            picture: 'gurita',
            name: 'Gurita',
            fact: 'Gurita punya 8 lengan. Jantungnya ada 3, dan darahnya biru.',
        },
        {
            picture: 'penyu',
            name: 'Penyu',
            fact: 'Kaki penyu berbentuk seperti dayung. Kepalanya tidak bisa masuk ke tempurung.',
        },
        {
            picture: 'paus_biru',
            name: 'Paus biru',
            fact: 'Paus biru hewan paling besar di dunia. Dia lebih besar daripada dinosaurus.',
        },
    ],
    'bentuk-pola': [
        {
            picture: 'burung_hantu',
            name: 'Burung hantu',
            fact: 'Mata burung hantu tidak bisa melirik. Jadi dia memutar kepalanya sampai bisa melihat ke belakang.',
        },
        {
            picture: 'kelelawar',
            name: 'Kelelawar',
            fact: 'Kelelawar punya sayap, tetapi dia bukan burung. Dia satu-satunya hewan menyusui yang bisa terbang.',
        },
        {
            picture: 'landak',
            name: 'Landak',
            fact: 'Duri landak sebenarnya rambut yang keras. Landak tidak bisa menembakkan durinya.',
        },
    ],
    animals: [
        {
            picture: 'pisang',
            name: 'Banana',
            meaning: 'Pisang',
            fact: 'Pisang muda bentuknya lurus. Lalu dia tumbuh ke atas, jadi badannya melengkung.',
        },
        {
            picture: 'apel',
            name: 'Apple',
            meaning: 'Apel',
            fact: 'Seperempat isi apel adalah udara. Karena itu apel mengapung di air.',
        },
        {
            picture: 'stroberi',
            name: 'Strawberry',
            meaning: 'Stroberi',
            fact: 'Stroberi punya titik-titik kecil di kulitnya. Jumlahnya sekitar 200 di satu buah.',
        },
    ],
    colors: [
        {
            picture: 'wortel',
            name: 'Carrot',
            meaning: 'Wortel',
            fact: 'Wortel adalah akar yang tumbuh di dalam tanah. Warnanya tidak selalu oranye, ada juga yang ungu.',
        },
        {
            picture: 'jagung',
            name: 'Corn',
            meaning: 'Jagung',
            fact: 'Jagung punya rambut. Setiap helai rambut tersambung ke satu calon biji.',
        },
        {
            picture: 'tomat',
            name: 'Tomato',
            meaning: 'Tomat',
            fact: 'Tomat sering dimasak seperti sayur. Sebenarnya tomat itu buah, karena bijinya ada di dalam.',
        },
    ],
    numbers: [
        {
            picture: 'roti',
            name: 'Bread',
            meaning: 'Roti',
            fact: 'Roti punya banyak lubang kecil. Lubang itu bekas gelembung gas dari ragi.',
        },
        {
            picture: 'madu',
            name: 'Honey',
            meaning: 'Madu',
            fact: 'Madu dibuat oleh lebah. Bahannya nektar, cairan manis dari bunga.',
        },
        {
            picture: 'tahu',
            name: 'Tofu',
            meaning: 'Tahu',
            fact: 'Tahu dibuat dari kacang kedelai. Si Tahu juga dari kedelai!',
        },
    ],
    'describing-animals': [
        {
            picture: 'kelapa',
            name: 'Coconut',
            meaning: 'Kelapa',
            fact: 'Kelapa bisa mengapung di laut. Kalau terdampar di pantai lain, dia bisa tumbuh jadi pohon.',
        },
        {
            picture: 'nanas',
            name: 'Pineapple',
            meaning: 'Nanas',
            fact: 'Satu nanas berasal dari banyak bunga. Setiap bunga jadi buah kecil, lalu semuanya menyatu.',
        },
        {
            picture: 'semangka',
            name: 'Watermelon',
            meaning: 'Semangka',
            fact: 'Semangka hampir semuanya air. Dari 10 bagian, sekitar 9 bagiannya air.',
        },
    ],
};

export function stickerFor(topic: TopicSlug, level: number): Sticker {
    return STICKERS[topic][level - 1]!;
}
