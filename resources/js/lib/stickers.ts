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

export interface Sticker {
    animal: AnimalName;
    name: string;
    fact: string;
}

/** One sticker per round, in order. The three animals of a topic share its place in lib/places.ts. The source of every fact is in docs/stiker.md. */
export const STICKERS: Record<TopicSlug, [Sticker, Sticker, Sticker]> = {
    menghitung: [
        {
            animal: 'kapibara',
            name: 'Kapibara',
            fact: 'Kapibara masih saudara tikus, tetapi badannya paling besar. Kakinya berselaput, jadi dia jago berenang.',
        },
        {
            animal: 'penguin',
            name: 'Penguin',
            fact: 'Penguin burung yang tidak bisa terbang. Sayapnya dipakai untuk berenang.',
        },
        {
            animal: 'komodo',
            name: 'Komodo',
            fact: 'Komodo kadal paling besar di dunia. Dia mencium bau dengan lidahnya yang kuning.',
        },
    ],
    membandingkan: [
        {
            animal: 'gajah',
            name: 'Gajah',
            fact: 'Belalai gajah adalah hidungnya. Belalai itu juga dipakai untuk mengambil makanan.',
        },
        {
            animal: 'jerapah',
            name: 'Jerapah',
            fact: 'Jerapah hewan darat yang paling tinggi. Lidahnya panjang dan warnanya gelap.',
        },
        {
            animal: 'zebra',
            name: 'Zebra',
            fact: 'Zebra punya garis hitam dan putih. Tidak ada dua zebra yang garisnya sama persis.',
        },
    ],
    menambah: [
        {
            animal: 'orang_utan',
            name: 'Orang utan',
            fact: 'Rambut orang utan cokelat kemerahan. Hampir setiap malam dia membuat sarang baru di pohon.',
        },
        {
            animal: 'kupu_kupu',
            name: 'Kupu-kupu',
            fact: 'Kupu-kupu mencicipi dengan kakinya. Saat hinggap di daun, dia langsung tahu rasanya.',
        },
        {
            animal: 'bunglon',
            name: 'Bunglon',
            fact: 'Mata kiri dan mata kanan bunglon bisa melihat ke arah berbeda. Lidahnya panjang dan lengket.',
        },
    ],
    mengurangi: [
        {
            animal: 'gurita',
            name: 'Gurita',
            fact: 'Gurita punya 8 lengan. Jantungnya ada 3, dan darahnya biru.',
        },
        {
            animal: 'penyu',
            name: 'Penyu',
            fact: 'Kaki penyu berbentuk seperti dayung. Kepalanya tidak bisa masuk ke tempurung.',
        },
        {
            animal: 'paus_biru',
            name: 'Paus biru',
            fact: 'Paus biru hewan paling besar di dunia. Dia lebih besar daripada dinosaurus.',
        },
    ],
    'bentuk-pola': [
        {
            animal: 'burung_hantu',
            name: 'Burung hantu',
            fact: 'Mata burung hantu tidak bisa melirik. Jadi dia memutar kepalanya sampai bisa melihat ke belakang.',
        },
        {
            animal: 'kelelawar',
            name: 'Kelelawar',
            fact: 'Kelelawar punya sayap, tetapi dia bukan burung. Dia satu-satunya hewan menyusui yang bisa terbang.',
        },
        {
            animal: 'landak',
            name: 'Landak',
            fact: 'Duri landak sebenarnya rambut yang keras. Landak tidak bisa menembakkan durinya.',
        },
    ],
};

export function stickerFor(topic: TopicSlug, level: number): Sticker {
    return STICKERS[topic][level - 1]!;
}
