export type PageRoute = 'home' | 'about' | 'teachers' | 'events' | 'admission' | 'contact';

export const ADMISSION_CONFIG = {
  classes: [
    'Nursery',
    'LKG',
    'UKG',
    'Class 1',
    'Class 2',
    'Class 3',
    'Class 4',
    'Class 5',
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12',
  ],
  streams: ['Science', 'Commerce', 'Arts / Humanities'],
};

export const SCHOOL_INFO = {
  name: 'Raj Public School',
  shortName: 'RPS',
  tagline: 'Education • Excellence • Values',
  email: 'admissions@rajpublicschool.edu.in',
  phoneDisplay: 'Telephone number not provided',
  phoneHref: '',
  whatsappNumber: '918233809870',
  whatsappDisplay: '+91 82338 09870',
  address: 'Campus Road, Sector 14, City — Pin Code (Address Placeholder)',
  addressShort: 'Campus Road, Sector 14, City — Pin Code',
  landmark: 'Near Central Park / Main Road (Landmark Placeholder)',
  officeHours: 'Mon – Sat, 8:30 AM – 2:30 PM',
  mapsUrl: 'https://maps.google.com/?q=Raj+Public+School',
  whatsappBaseUrl:
    'https://wa.me/918233809870?text=Hello%20Raj%20Public%20School%2C%20I%20would%20like%20to%20enquire%20about%20admissions.',
};

export const IMAGES = {
  schoolBuilding: `${import.meta.env.BASE_URL}images/building/school-building.webp`,
  heroCampusStudents:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHLClTldDCVmOnxO735IX83pT-qHdKBuUMd6kBHIKLQD_naL6yB5Eymga6xnkY6Trijb4nzLQfIn8KRAAZgYSlbW6QRP13VBuWHHOjHsbKxhuFUskd1gsD8Vdns9WXYOGISkWeQKLVemp4k4ZtWe8Xkw0Ts-9LKEYkk0FlOzmfCe5zyROiJAXhtoxn3ZqCigvVAPK0Qc50VcFRoytZSvKoVPuIKTPtjpdBJKuJzsUGvg3hX-L1ipN8JQlv-EQ',
  aboutClassroomLearning:
    'https://lh3.googleusercontent.com/aida/ALJJyrDSEyMI2-krkhpv7pCnBQ91joBv3HLLc3zDMTcd44kYR2JRW1iqXmbnh7SsDDHV4-MIoZD-sIs9IwpQh_dSr1B3a6ORrD6n5Ira6PESgN7nXMGdLV7faK3-BgMGgfIoNG6k54_9ddKqYXeQP8mX36R64RuA1h8nF3qa5l6XHjFD-Lc5TV9nnQfUA_HJkuxtgELom3woL1QiQ1KrQc4XAZxQJnYVe5stENjgLx-B1v4ac9RNr1JIAQu9kkSTPAThfn5w1w',
  aboutActivity:
    'https://lh3.googleusercontent.com/aida/ALJJyrCN8R4gU-zOK_9_HG1_1bOnUZR34M_RPL6ja2RR9qCtLgz9yCFh50tzpbJF2QZlisUmUylmTA_V13wcXub85LR8k2GrLvrRsGcBQli1-NwwlbwvhtFl7oBUXpwthCudwVJPUSQ5xJq4DtWAiu1WzOfDCOmzk8_pQaHv-GisLTZLN3nTKR3w1YU1Tc3-WY-4UxjQ4J_bt6NOKMrRHVjp8omWCgPodjOGPAyzD4SwjPjqkkVgS-d0_01J',
  facilityClassrooms:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7r-7S2ygEdnsEP0IWfrxkozVRJKyOH5iN0mwP9EqC9KmtJFmVjAtEhaVWG4o6fnj3VzPK0tcmoSoe-aIuujTM-STpgYfdXbr9w56Vwv1mLz4a3WVKvU-S8ahGiCo2jyxWcRFtqdAlbu8OJUK-bY3m7vIYEsDf2rwcDJLruLu6vdVbPF8VWtOcOZVHdBytkmo3Jo06i6cMF66hDJi8fmd1EDn0gAdFrLmKrRi5_G6x1U5p2Q0HYnYUyJwDMnQ',
  facilityComputer:
    'https://lh3.googleusercontent.com/aida/ALJJyrAgqqgeQH6jpDHNZjAapWwvSmEwmo7kP-Zsxk-OEBpfJjmH8R0pPtZ3H_a4166LJnlOVXZRaaxwnWhOBtt464WYPO7RME-Pzibofjruj57SHx_7EVGYLCkWjOkCupBv0hAPqor6xUkgApr3ovrhpV7lgktAPROz62Zk2u_F63-_Ls_0N-SsEa73eRBAlOl3gEo5EXoh18bsS9PmDLRv83iKgNPAZu_Wgi1ZescZ8v9Qj5OpwZ4RRCsax2Y',
  facilityLibrary:
    'https://lh3.googleusercontent.com/aida/ALJJyrCxGRmOMKBkK9EMLcnUnK-sq8fyrRmcRMYBv8hvqG8fJJnOvHbgCRx_vsBniw897Rs7onfovyMugOgOX64vNWzUC3zshxoE6G9939OTywqtIGRHEqBvNtx6CLLfeHlFiN-4qodniwnxU0mvM65Zop9ix5YbISyRfzQKjDx9xtPxd_md4ne4zBCZN52Dsftb6e31Z5245MjQyLWH7KdWfvlc4ybTXScut444MYWgZ4xSXW8Iyp3S7rQ-5Q',
  facilitySports:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8CwtK5msljP_BUWMdzAM-_t-mQcyILiesBsp2fcpe_ooGt3oRqxn6X2V3VutbX4b696KaQRlmoe1TcwTBLR9KRDC4_RUeQvAghP7Z1SeTAL_RZ2n7REkzvNWAdMPjL767s7Q9haVO3iiBa11Om85okhE_hKbTMLuMKj1FJxK4izBgGpWe7Ewtuf_qlvjYnk2w0LMLGR1PWbr6haVAYlCZ-_HSYQnVa-jX1OVAORBa38bfHSZ1PbKOOA',
  ctaStudentPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrDa4v5yWxoPnw348bK3RUqKrKb98_oYMZxp8AE9lSesYDdZqsTbx7ZAa4qXhlsa68l-GMDhi-TJzc_LXdE6ff_gIGRlbXxZuUbfrMdAVeNP09UzhJvESKRNnoHpFI5lcBK_NZXXklJETof7JCj1hRtCuR81DSZF5MtYTz6dRQzjDpki_bHg6c_FWlu4gT9oHMzxpLL2ftL8Wp2aOXex0BsrZTB4LNQeh0zI6tXSFp-hbnSQKZT26D16vBP9_t9X',
  aboutHeroCampus:
    'https://lh3.googleusercontent.com/aida/ALJJyrDRbr7187YTpuBUvHYs85sNawIKaD4W2XR6mzCdc_1VkE1u-oby6OT4eC6q2kbhfNiOhy9k9mgJlo_2LqQNBJDNec5JEfkp_vF4XYdogGkMNsJ9MEGQUn0mmwUrLheVyBWOaAnXUgkC75-EQXL_kwPPCOPW_rcl-9KcNikAP5bdnwy5-r-YBaLsQLGssstLY5wPRsE7QFMFKIvS2a37TCDeInhKW_b1dOPn_1Mz_vxTy_d6W3nn7IazZd8',
  aboutCampusBuilding:
    'https://lh3.googleusercontent.com/aida/ALJJyrCwuV16NBJNWhXHpUVSbc3_HB8t9B3UBcIdFDzBkXHVmcLIdvd_gFJgTgVM5pmawO2Ob7WdYldBTncBM9ixmVgIWtaqdqVuxcAOIZ6uk6dnE9WOi22ZHlvG-f9FYKcZZUOQbhTYoP4idgsSFjB5HjqumpPEvMo4bODMavyuPslh-gXUztn4Ejcg7xd76u7VgXg0e-299g_agyYGIZ6_-AsfwWklmD_oXtfi5QARzavDFr0JoQunPfjXe8y4d7Weqw',
  principalPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTNSA2h4xaP5h6PEY7E_0vy7s2r-QWyHJBrJd-3sq1PaAH3Pl0ozZqA9z45YPx9lXdA5MnCUkvmT0GCCV5YB5ZX5z-33VP8h0TsQ7_A7Jda-ISCel8J37IQzZBHRc7dMhewd9Q2ejUziTNuNHheLfK5JLRoDZKbbH2mUuRtUcWhtLgGVwRfCpm4yts_D3uCmis9g8Kzh9eL6V1FKTq9zUlMIUIcatjp5IpMFFqVBjZLwmNr2keTHG30dzV5Q',
  vicePrincipalPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrCFDG9yimxDQStp18m2KJbWDSoaIDSWPyCAEJKgTC93FgGFvLBGWcdeJLUxs4xv-Bl7NkjMT-q1YVC7TTNMInwd297_7l9eLZxNeTb4YbRDx7TQd0luQaIh8_lx2dwWTgommFzFkY3gg3e0rPZg1A12gXbLuuV1EEG1QaSJMk5QI-Shtn16mbH84VX8wF80iY8DhYwXiU4GjbFa-_fZH-cpEpEBPUJQbcAb8bivkpi-XwWNpVtONTWo_ozwzJpJOVdL',
  teachersGroup:
    'https://lh3.googleusercontent.com/aida/ALJJyrBGJcN5d4m4b5rUqid5MGSp2cozIUXqe0XW9fw-PjDpJACOhhQsv7BlmZPkxAjiyvgBd4GzLFW2TG3NzK0TrDqEKD4lfePmsZmbZ8RMzDVTMginGG5A8clywiz9y24Jac0_6jCbamjJWcf1vQDGh78jGSmKTJibmM4dxfai6vEn-k8RR8FJJ7NDUmXsictlTpTifv56UAthhqS_d_rIg7D6xw5nFaPAJIzPTjjojUnUnB_A1eXeTGB6',
  eventHeroCelebration:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYcCZ4DcWelVbUTiSHUk4KdC7NNBglSYbSzLAHpY8kNvkDy9P7xVmMXnFl4hvC6PHYLqEhSjT63C1Z7y2Aors4dmIGS3lUcIj-JcbF6hMVF31NQVGFDd5S4KvN-BkHTTJKXD_qEbOSUzBUkgTSTFxt0QZAWCR9ey69gdIE2IuKHCBYzZT04maLV6e49U2lnEFQdvrm4_QdtxcERsss2SQrQN74UlE120hRCaqOQR9zSpDmTmzhIs3uy_Dw1XvZMg',
  eventAnnualDay:
    'https://lh3.googleusercontent.com/aida/ALJJyrACPQ2GvMUCz9R7NFFc6_7EqYlg1zOQh0Wyq4Ykn_YV9ckjH-3-1jwaAmeNPEAZnCw2MUtRYxowUUau6Vrr5SeP8BBUKY605NBX90TLjyqwTiOTpw_-WQJxb4cZINEPh1M5KFnWhZx2oqxWNGbxaJbtBdAAH1Eck7EkJTqEGVQR2LRTY5Hqucgr1xFzmAnPLlaohY5LvxPqSHlm7o5Aq2Cl4Q_aYorV8HfFu5xGSF4fKhE7OO33alAIW40',
  eventSportsDay:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbJlDGQjwBTYnRlg4arrprJyHyOo42LL8eMDu-Aa97PJ6RLXrUUsUr9PDl59MJHdum2dZTtWYUs053Ai8uN6ytCoMkFFnlyrfbDun11EbE9486_UnHuDgsmu52u2hm3wcYI6UdeNwnB2s86JZ5iaKVqgkIeCB9AVqybiLDh6eHO51yaNJXi9Df5j3WXl0ylFYOxV7swetnAyKpHhKZTanOP2tUXyFsD9CVGZ_O0G7IAymyTNZQGBDpTug',
  eventCultural:
    'https://lh3.googleusercontent.com/aida/ALJJyrAuskgbgL31r1hZ-mvk4xpF-HMHL2Qc1v-du1XvYxU69cGLC3F_KXPLo695iezVuACqEebtWa_3iZ7ih7FNuXzsdT5diKk_eLljE538E_M_WXgnEP7P5UzQRumkn58mwuulSw7c-lVz_w4HgXIv-ZAw_V32eVQ0beUAkTZQyNrZR7nNPX_8yzYP7av8PpTxH-_W_icpNolOWvvcUVj60AkHGoFzo-KCt4yBAv7AdN-Pp2toMjD6kMC0',
  eventArtCompetition:
    'https://lh3.googleusercontent.com/aida/ALJJyrCIyawJJQrFaF59V0ECFOoflC-K64l5cep4pmT3lT1bc0e2QhTteU6tmfsYJd6B7_oN6tFS2UrXLjihTvzePveADerqRKK_QRmVOv1TeROww4oIl8ntMf4IvU4gXFxs3_Xfv-Md5irErCZMvEAfKsALAyVq3SK_cNC9bC6mDJFquOKPCGY1H5mCHOBM4BnS1fWmM0OyWE_qj3nOhgYV42iNywyJ9h3ikyfB6gzf_80a1OmoHeqjatj0pTr34Bywqg',
  eventScienceExhibition:
    'https://lh3.googleusercontent.com/aida/ALJJyrBjRl1e4Q_NNpztDuFdnqC_9_Vt5q8uhhyX4Myv7N8yj0-mFK6sGVdN5u0NYRb59sUDNmaei1fF6i7SeIdWk_RbyXFcBy2wmJ-a2PAEVZUN8dgM0Po4eEXdxLY9nzcrdQhbQ2Ke5UZ-MlUoYuyJKOXtJcBIyi49ImfhJREEf2l97qEB6HjAn-h_twoz62K3SNLTVPwPrNXIQJGA4OSDsQgBQiBDheCTjHdCFKJ0IVyy06Zl6wn9ClN3wWllmC8Xh7Xryg',
  eventAwardCeremony:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiHCRs8_5zJjEV0hCiIqiSS6M7NmPkZTH5LoBFQ-axtyAESBy6KiPRvLCDifDhd8HGA9A5KSMxIOPN8Po7eTo2Dx4MjtrUnKSqtCOtXqscXqFCUsW1vyBCoP21Kk9-vF4GU4dNGmCJr3EpdJAy_0NuCHi5UxdD0jXZz6DWTQrHXae7aaxGmYfGw2gOsckkaRce-xY17vGjXvCqaQ2a3g3IJ1tI9_TqKn4ZO_6U_CsLSGsFC51jW4_Kz1FbRy63',
  eventIndependenceDay:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLJjeGfpYNwqYK1in8RtJkrdjwtebJSjk2_7CY2STxL8KUXIgPTwwBaT6ppireGSzohkrTYpj0WN_JI0U_Wz4_hm_yB-npjfUVmgoxFZC_kg_Fm-U2EOpMMdLC0xqHrLuyskXW96rZIgh80rnzeTJMa1KKUgU4lxKJjMpvJaKAN4TMk0B0d2Y0WepJ4vtairGDZgr_iR0ZIL61twtBY6jRAa_h0XMTeU0jSJ2Q-fAK35evCjEAy0quuN4eL_D2wQ',
  eventWorkshop:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHNruYqOTa9zHvfuckEjMEqrCbJp8061lciw5rZKzW21DQJi95W9_u_klZ4mYrscKGlImQlBFKV4WGT48alpQfeQVlTHV4k2pq77QkBvgjE4ikHZkUODjnB2GTF-O4nOD3Y8v6VLFVpd1VzS6e6u3RdxDnygVIfMcUFFI4KQ2I38jSH8I2v06-sK8eEr6TPuIKaLaFQ45I8ZhU_4j6JhFCtc1CEJswAv32GuvzBwhTZmk-j9BnWANa',
  admissionHeroParents:
    'https://lh3.googleusercontent.com/aida/ALJJyrCRyWZsXJeh9xuBwp8Yrrpkxad-a9zPucBbX3qQA49nXLVaT4lT7c00zrvsMQBKcAUaPcBQ-RiwlK_Qd3pASgH8-V6bmjLRhHHN1zzCVP3ThW_w_ytdJp330IE4C7GtfBU__q3mhAPGooZzQPJk1eC7E4srEZFlfcoRhYlIjj6iiqckEi8fYwUQQK-QB-qLr_D92JOw90Y-j86JQqXkjiWo-FBsM_gPeZIF8IRUdpsMdPYZezbSInq3Ujuvgb6QNQ',
  contactHeroReception:
    'https://lh3.googleusercontent.com/aida/ALJJyrBi1mcLs17pWeOe1xWu9G_8HDW9I6DIheITfORD5S0tEUlqrMY-W-dufvYx3JC_soj1upmZEvAuU-LKoTGwWc2d5sje1pGqi7nkY_wP2jZmdv0sm1Qp6u07UjMyofXCSEx8A_jpjM0kLkku7wyCLmVpA_1PB7CT9CrkTteK8B2I11tSATlOq5GJkFVc-9ahj4kfSe1IYC-7sbbYxiLV94315v8aM2ghpgF3wgttU6lklrux-gHuHIya6T-jtYdfqV0',
};

export interface FacultyMember {
  name: string;
  subject: string;
  designation: string;
  qual: string;
  dept: 'Primary' | 'Middle School' | 'Secondary' | 'Senior Secondary';
  img: string;
  bio: string;
}

export const FACULTY_LIST: FacultyMember[] = [
  {
    name: 'Mrs. Sunita Sharma',
    subject: 'Mathematics',
    designation: 'Senior Mathematics Educator',
    qual: 'M.Sc. Mathematics, B.Ed.',
    dept: 'Senior Secondary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCQjU9vHh3HFZ0-97iR4LdtGRpO8WIeP5W3e57lONFRE8mJx7zn_Lvjfinxw5-LRYtRV5sFltxc_y0e3LQnEAQIWLPxBj8-4-Qd0HadhIRQmEISjUVGk_Geyl6XtaMnh6ZRQ2jQqEyn7_VTJ-YiGAXp-VE5R2SPdo6LUcyMCNLhl3yStXAgIWI4UkZpL0cgLqHzFJCAQBfdJXQau4wPgnEZltNuE2PWPQFZvpmXhC-Nj6bV',
    bio: 'Focuses on building strong analytical thinking and problem-solving confidence through clear, structured classroom instruction.',
  },
  {
    name: 'Mr. Rajesh Verma',
    subject: 'Science',
    designation: 'Science & Innovation Lead',
    qual: 'M.Sc. Physics, B.Ed.',
    dept: 'Secondary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDf_4JaITNXu0-iOimK14mTBBlRnO2ABIJH9zaX7hBc9EL-IeO0UoKxy2L-yUhprgUgZpYEwpWYyx-1KHxCuklikJDxoYxL5v9Fz-ux4hGzJ9VqDXTFuI3FbkiihOQaN2CiWf6H9zpHpGWWcZYZylqclOgJPQJWOkjo2o9QENGzIdyQkzlAwBTUBoUPxgLn3dVfaAEqdQ-gGUJhn0TBdSWv-v2Whyreo4rWQrrnQL7u38g9',
    bio: 'Guides students to connect scientific concepts with everyday observation and hands-on laboratory experiments.',
  },
  {
    name: 'Ms. Priya Nair',
    subject: 'English',
    designation: 'Primary Wing Coordinator',
    qual: 'M.A. English, B.Ed.',
    dept: 'Primary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrC2DfDoC76Hp_JW4P5Weypi3EC3ahtasdI8YOdHR5oY1EzYUkNC1nyOOSCWWZhrGnSRKlZogQnFwsSBv9z7a2wjlso3L7wJVKThahk-oJ814TPkuUTbsWdKINsJUnG1BTbnjgm5mCmnRN1DtO9j4833KJ1x3RqTGSTqsANhom5zwEIJXdk8fMOYvfAYSsaLjf9q4PqHUKZpbbh2ii-NWPKBZom2nPQEm4X_Lw099UHchnk',
    bio: 'Nurtures early reading fluency, expressive writing, and joyful classroom communication among young learners.',
  },
  {
    name: 'Mr. Vikram Joshi',
    subject: 'Mathematics',
    designation: 'Middle School Mathematics',
    qual: 'B.Sc., B.Ed.',
    dept: 'Middle School',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDsxTvdRn67PBnVFRLlN9HIWb39Ws6ivkQAzmfTk8ky2e6Jc8jqMa3AsmWYnaFYnKrVq77zE2SCl5KKW6yUHtUjIOpG9WjYfP39bxrgBdfmR_QFAndUCACepRvo_w7fmOGrbuL5BAJlcCf48K8N3Y6HwDuJFfx0KN4mLazrYdW6vTOFGTS-_4sCQ48HatErX7a_twlA8blVYgAkqad4LU1ZTXLSKgxXkGy1E1QT-3Q-LPY',
    bio: 'Encourages logical reasoning and collaborative math activities for middle-school students.',
  },
  {
    name: 'Ms. Kavita Rao',
    subject: 'English',
    designation: 'English Literature Educator',
    qual: 'M.A. English Literature, B.Ed.',
    dept: 'Senior Secondary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBPIePq-nrNHFT8nSH7sdpnH1UMALuBDSxQcLwvGJqXm2VVjJkerfKsearqQO4qa2knrWMjGfajReV8XzoowZXFtVHA9YLIAAK0W_cTWzTHj9az58YlA-D46REamLCtvfXFsa83LfTZdAu8L8s0_S1cTvB_9mi0XyrzASJ0DhJR8002jF8Xi_3DoPoEoad0-AwUFmxJcMfT3vX0oRzNrIG8M2plOMwwy-387ctqkLUNm6c',
    bio: 'Inspires thoughtful reading, debate, and articulate communication across upper grades.',
  },
  {
    name: 'Mr. Mahesh Tiwari',
    subject: 'Hindi',
    designation: 'Hindi Language Educator',
    qual: 'M.A. Hindi, B.Ed.',
    dept: 'Secondary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB4EhZzbNZgGBKtebqicsfNB1GXBCXRXpE2SBB0lymYo8mChcwcD5hfcEhS9X3ZdfCKs-D-JBuBHbLW1RwlRVMDzaeefMALnXmDBEAYebvYhwlIwLM8ci8hicX0Gl2lcC7Lc2TnXu3lYjxXe4qdEb8DyeDZY3uG9AN6dELqN0IXRzuoE2bZ7Hx8wHa8rciwmQH7TEVFc16mf2zCJaTROpL0fROjDp6pJRDrQAEYLIcLwRoM',
    bio: 'Cultivates appreciation for Hindi grammar, literature, and clear expression.',
  },
  {
    name: 'Mrs. Meera Iyer',
    subject: 'Social Science',
    designation: 'Social Science Educator',
    qual: 'M.A. History, B.Ed.',
    dept: 'Middle School',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA9w1_vtg1QbosLVRipOSfDFimzqPkG3vyL7xReSZJZp3UYwOd7jT30AtsSgizKA2XEfTokzWXHwIoD3VKFNL2XHbPkeWIiJ3mKqY92LgsZyk4kv3vDQlMjGwvxbo7FBMeMeAf0OtRWnNhVOW9GDTzdTXqxWhmZg3Wla8MGZ4W6hYHcxCY805AkKHmtxnPjrMuY7etYpvvltTmbBXdcGC2TcBh1jApA95JKfxgvNs96MWkY',
    bio: 'Brings history, geography, and civic awareness alive through project-based learning.',
  },
  {
    name: 'Mr. Rohan Kapoor',
    subject: 'Computer Education',
    designation: 'Computer Education Lead',
    qual: 'MCA, B.Ed.',
    dept: 'Secondary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCSA-7GnyL__1VQqfJQHIzFnQ2bGZ5rYZzqJWv-KsFi4QZwvX9u3cOO-_xvzR_djVJ81MXEptbLrcy5Isni1tVi4x39rrd-O-lCWoJktP2MaxNmHXReE4JnAesq22vF_z0hbrbaRwBKqUOvynRcbCObdv-9elS73xzzfYE8Ix4UKP6SzlEknNxY_-DuttjulxhjXD4wFwAdnKxg8nMe4ZnXpOZMnf5tIEY3j-wFLZSiAm4k',
    bio: 'Introduces practical digital literacy, logical coding foundations, and responsible technology habits.',
  },
  {
    name: 'Mrs. Gayatri Mishra',
    subject: 'Sanskrit',
    designation: 'Sanskrit Educator',
    qual: 'M.A. Sanskrit, Shiksha Shastri',
    dept: 'Middle School',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCIfAqpXD_owtC-xVuUNX0oiOMOLryIUm2s0nZu-KyZ_wb6fOl2f8-xdxf4VW-oTR4IHfUv9WB2BSZF85mYsoLYMCg9RBfp4g2oQLe0H1MaY0KiQ1nvU0Nw-fpJO7BcDfGP2AKDJrxnuc4lf4QQ6LgSJ44l1bEP5A8qGgm93ScYUd67C1Y7zucCHv2hzOF9rGbGzk0-Wcaf380KXUof50WN6DcMXwhRhDH2uoq9sjjclpG7',
    bio: 'Helps students discover the structure and cultural richness of classical Sanskrit.',
  },
  {
    name: 'Mr. Arjun Singh',
    subject: 'Physical Education',
    designation: 'Physical Education Coach',
    qual: 'M.P.Ed.',
    dept: 'Primary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCu5T9qZjLfVrAOkO3OowZR2sYu9f_mWKv0Cj7XtM8UJe6SeSt_JRJjx8E39qZfj4xj-V4I8FrdSXRDJ5oazqqoCcNc8LAzZEpUjGagNyeelcr7-fXTncXEip4VylNfnkULpeTralmp-Fu9dutbMh-srqArMP_7ZRZVoSfKh3cxQnRw7FsAOP2d4iWX-_4cwWQaw2ZvEWS8619TxjXjHT9DizIEIrAnSlIhI3hRIbRc7Nzvyg',
    bio: 'Promotes physical fitness, sportsmanship, and teamwork through athletics and outdoor games.',
  },
  {
    name: 'Ms. Neha Kulkarni',
    subject: 'Science',
    designation: 'Chemistry & General Science',
    qual: 'M.Sc. Chemistry, B.Ed.',
    dept: 'Senior Secondary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCbYqsHRbEA4jwIae59vUldtdrcJK0UV_7d43IyC2t6yDJphdDFe7OexuHiwQ1D0pAbGbWDrXx0NWWPkdAAmnv7km9F4RJ9pyFLyvQAbJ6WUAOfUOUrq-8Ns231DWjlfHdsKCfIwGQZvNBkFUKHlGHy922KihsQZH38vzVBX2bFXR5xHMX_z1V8m__Dihklzq9VYH3n3Zv9K5aLnyI4w_1VLYIXszX3wtKfLBEiS3smxrZpPw',
    bio: 'Supports inquiry-driven science learning and structured laboratory practice.',
  },
  {
    name: 'Ms. Pooja Bansal',
    subject: 'Primary',
    designation: 'Foundational Years Educator',
    qual: 'B.A., D.El.Ed.',
    dept: 'Primary',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD-ughH3ev9zUBilOlizfvugCJJuj1J4wZ74-BN--xgTolA6FqGqhP4oENi8zlUO8y14dZ6haBZzz_60IdfM8BGzw4FpodhH5Jz80AcdVaN4nUE6eimZuhZypMSrbSg1xLKJGSWhsYBwEcaraiYQ04c50EWJO97Xu4FTXLocDjRyU_EFJ3WbAYKDKqU4dWj0r_Br6rzejQdcIPYbGEv94kSLCJGrcJmADNP3ivHMC-Ts2kylg',
    bio: 'Creates a warm, structured classroom routine that builds early numeracy and reading confidence.',
  },
];

export interface SchoolEvent {
  title: string;
  cat: 'Academic' | 'Sports' | 'Cultural' | 'Celebrations' | 'Competitions' | 'Workshops';
  date: string;
  desc: string;
  img: string;
  extra1: string;
  extra2: string;
}

export const EVENTS_LIST: SchoolEvent[] = [
  {
    title: 'Annual Day Celebration',
    cat: 'Celebrations',
    date: 'Sample Date • Auditorium',
    desc: 'An evening of student performances, music, and annual recognition celebrating creativity and togetherness.',
    img: IMAGES.eventAnnualDay,
    extra1: IMAGES.eventCultural,
    extra2: IMAGES.eventAwardCeremony,
  },
  {
    title: 'Sports Day',
    cat: 'Sports',
    date: 'Sample Date • Sports Ground',
    desc: 'Track races, house relays, and outdoor athletics fostering sportsmanship and physical wellness.',
    img: IMAGES.eventSportsDay,
    extra1: IMAGES.facilitySports,
    extra2: IMAGES.heroCampusStudents,
  },
  {
    title: 'Independence Day Celebration',
    cat: 'Celebrations',
    date: 'Sample Date • Campus Ground',
    desc: 'Morning flag hoisting, patriotic songs, and student speeches honoring national pride.',
    img: IMAGES.eventIndependenceDay,
    extra1: IMAGES.eventCultural,
    extra2: IMAGES.heroCampusStudents,
  },
  {
    title: 'Science Exhibition',
    cat: 'Academic',
    date: 'Sample Date • Academic Block',
    desc: 'Interactive student models and scientific demonstrations encouraging inquiry and innovation.',
    img: IMAGES.eventScienceExhibition,
    extra1: IMAGES.aboutActivity,
    extra2: IMAGES.aboutClassroomLearning,
  },
  {
    title: 'Republic Day Celebration',
    cat: 'Celebrations',
    date: 'Sample Date • Campus Ground',
    desc: 'March-past, cultural presentations, and reflections on constitutional values.',
    img: IMAGES.eventIndependenceDay,
    extra1: IMAGES.eventAnnualDay,
    extra2: IMAGES.eventCultural,
  },
  {
    title: 'Art and Drawing Competition',
    cat: 'Competitions',
    date: 'Sample Date • Activity Hall',
    desc: 'Young artists expressing imagination through colors, sketching, and creative themes.',
    img: IMAGES.eventArtCompetition,
    extra1: IMAGES.aboutActivity,
    extra2: IMAGES.eventCultural,
  },
  {
    title: 'Educational Workshop',
    cat: 'Workshops',
    date: 'Sample Date • Smart Classroom',
    desc: 'Hands-on learning sessions introducing practical skills, collaboration, and curiosity.',
    img: IMAGES.eventWorkshop,
    extra1: IMAGES.aboutClassroomLearning,
    extra2: IMAGES.facilityComputer,
  },
  {
    title: 'Cultural Program',
    cat: 'Cultural',
    date: 'Sample Date • Auditorium',
    desc: "Vibrant folk dances, music, and heritage showcases celebrating India's cultural diversity.",
    img: IMAGES.eventCultural,
    extra1: IMAGES.eventAnnualDay,
    extra2: IMAGES.eventHeroCelebration,
  },
  {
    title: 'Academic Award Ceremony',
    cat: 'Academic',
    date: 'Sample Date • Auditorium',
    desc: 'Recognizing consistent effort, curiosity, and milestone achievements across grades.',
    img: IMAGES.eventAwardCeremony,
    extra1: IMAGES.eventAnnualDay,
    extra2: IMAGES.aboutClassroomLearning,
  },
];

export const GALLERY_ITEMS = [
  { img: IMAGES.eventAnnualDay, caption: 'School Celebrations — Annual Day Showcase (Sample)' },
  { img: IMAGES.aboutClassroomLearning, caption: 'Classroom Activities — Interactive Learning (Sample)' },
  { img: IMAGES.eventSportsDay, caption: 'Sports Competitions — Annual Athletics (Sample)' },
  { img: IMAGES.eventCultural, caption: 'Cultural Performances — Heritage & Arts (Sample)' },
  { img: IMAGES.eventArtCompetition, caption: 'Art & Creativity — Student Painting (Sample)' },
  { img: IMAGES.eventScienceExhibition, caption: 'Science Exhibitions — Student Models (Sample)' },
  { img: IMAGES.aboutActivity, caption: 'Group Activities — Collaborative Projects (Sample)' },
  { img: IMAGES.eventAwardCeremony, caption: 'Award Ceremonies — Student Recognition (Sample)' },
];

export const ADMISSION_FAQS = [
  {
    q: 'How can I enquire about admission?',
    a: 'Fill out the Admission Enquiry Form on this page and click "Send Admission Enquiry on WhatsApp" to open a prepared message with our admission team.',
  },
  {
    q: 'Which classes are available for admission?',
    a: 'Class availability depends on the academic session and seat openings. Please contact our admission desk on WhatsApp to confirm availability for your preferred grade.',
  },
  {
    q: 'What documents are required?',
    a: 'The verified list of required documents is shared during your school consultation once your enquiry is received.',
  },
  {
    q: 'How can I get information about school fees?',
    a: 'Our admission team shares the official fee structure directly via WhatsApp or during your campus visit.',
  },
  {
    q: 'Can I visit the school before admission?',
    a: 'Yes, parents are welcome to schedule a campus visit through our WhatsApp enquiry desk during school office hours.',
  },
  {
    q: 'Does submitting an enquiry confirm admission?',
    a: 'No. Submitting an enquiry does not guarantee or confirm admission. Official admission is completed only after consultation, document verification, and school formalities.',
  },
  {
    q: 'How can I contact the admission team?',
    a: 'You can reach us on WhatsApp, call our admission helpline, or visit the school office during working hours.',
  },
];

export const CONTACT_FAQS = [
  {
    q: 'How can I contact Raj Public School?',
    a: 'You can contact us via WhatsApp, phone call, email, or by submitting the enquiry form on this page.',
  },
  {
    q: 'How can I enquire about admission?',
    a: 'Visit our dedicated Admission page or select "Admission Enquiry" in the form above to connect directly with our admission desk on WhatsApp.',
  },
  {
    q: 'Can I visit the school campus?',
    a: 'Yes, parents are welcome to schedule a campus visit by contacting us on WhatsApp or calling our office during working hours.',
  },
  {
    q: 'How can I get information about school fees?',
    a: 'Our admission office shares verified fee details directly on WhatsApp or during an in-person consultation.',
  },
  {
    q: 'Where is the school located?',
    a: 'Our campus address placeholder is listed in the Location section above, with a Get Directions link that opens Google Maps.',
  },
  {
    q: 'How can I contact the school administration?',
    a: 'You can reach the administration via our official email address, phone helpline, or WhatsApp desk during office hours.',
  },
];
