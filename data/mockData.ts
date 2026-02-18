
import { Photo, Category, Album } from '../types';

export const MOCK_PHOTOS: Photo[] = [
  {
    id: '1',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7uoCLwL2VxD9-8TiqTS5cCte-jdm_lv9dMqrntjqMzQ9yH8diptU3RphpofIs-9KS6vHj7qz3lIT4lQdK5keIZfo63D9xsx_fxVD-bMqZ7cOd0wAFNLpMNCLPmYeYxxT14-6qNS28JnPxBPn4OCOl8x75QkBQEW7Yfk7oulubQlXXwkjUUH4SwOxGuexfGNsG91jN_9KHxKYbYZWMP49rUI3uI5z7madsqz5HlMm29gds1lA_zLNof74SSc4IhHQjj4zXcq6eZFg',
    title: 'Mountain Retreat',
    description: 'A beautiful mountain retreat with clear waters.',
    date: 'Today, 10:45 AM',
    location: 'Lake Louise',
    category: 'Nature',
    isFavorite: false,
  },
  {
    id: '2',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBU2qOJgiwQblzneO-TuHw1u6k6mDrq4RR6zx9yPduT4Zh1F8X4GWW8DiuL4-_AJ_XrkwJCUlPUwF9YUNuuW4rAksO-AwomnJFEaLULL7hJpcQJqkiG6Qb8-kPTsrbvEKikjri1K3vycctPpvfHPvEYCI004FQZN5rNSwvHL9vauDU7kuo0TDUblou-g8kCX73PDkYDINNPflLUfyVb04E3a1IP22dS-Gixl-bITAO6IM0C6cLwBfrPoINcS4wknFl-3oOwxUWd5Xg',
    title: 'Morning Coffee',
    description: 'Fresh coffee in a warm morning sun.',
    date: 'Today, 08:20 AM',
    location: 'Downtown Cafe',
    category: 'Travel',
    isFavorite: true,
  },
  {
    id: '3',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUH4WyadAOtEDQ1ZjGOjegvh5q-FOXKh-ufhTiYyZwBQmeQ-WkMTTyzI6HCFrvfbhSn05AXCBBoK6hlZ1GWhhvBSU2RbGLgDB_i74KzxhYiNn5io9QZ1FEbi-OpOlPE-RbAODv_4cSfGQH9ch2MoAeaWIYjcdaTV4PPAClnm-QpHxODT7dzRpy0avHOUk7FiANNG70dx0FjL3SvusXg-t96SR_2ZAJ7qSN5R68hIfxstUQj_kuHFExhhz6WcjpdwuPFw2UmHFHtmQ',
    title: 'Green Valley',
    description: 'Lush green fields extending to the horizon.',
    date: 'Yesterday',
    location: 'Tuscany',
    category: 'Nature',
    isFavorite: false,
  },
  {
    id: '4',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC-50JS6nOSzbArJfDd5ZOAxiRlNN6ncnIL7UVg9d11Jr8pCxx5vHCQkmPfOG_ROTULfTLLEVWaB6tuJ4jGYTCoU9_CupHHzh_GvY0XSMVnXIYPZbOJQomDw91yn7GsvtA0LB8rnP9alBxwislyDw9gsmna_uxeolAnXahGmzaCZbCk5tr2HM3tZs1l2lxrld3WVH4h-eIe65FNNNPePWNBQ0pv3sxazM1prporfT-Qe23oA6bQ7ppgMQngZYanV8fj6Vo2rp5h5Y',
    title: 'Canyon Trip',
    description: 'Exploring the vastness of the Grand Canyon.',
    date: 'Yesterday',
    location: 'Arizona',
    category: 'Travel',
    isFavorite: true,
  },
  {
    id: '5',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtP32MXzN22EkcXOykQ-ZNBH37016KgeK-BJI5sne1lGTHeqq9RRujVksev70yKV-aIZvGb_0O2UvzCW-HfHLIB6gd6ajrMpBPJvRtciDLOFTLzqrZ1PdLJwRQJaFwr_LP4tXMNxUmQa3CIN7Fl2YxPvtIKLgoy8LudWfJRg1AJSiZZ1PEAUjq7J37MSITryxNByR486KOgJefxR5DmClvK-15IwpNSCueHMcASFAMcc5h0vaTghY474qfZze1GOeAzbkDmF7yIps',
    title: 'Urban Lights',
    description: 'City skyline at night.',
    date: '2 days ago',
    location: 'Tokyo',
    category: 'Work',
    isFavorite: false,
  },
  {
    id: '6',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLjTDrtRja3SYJFNdcTKsxqdelIYZH6-Hw5PUY-axuH906maxMdeXizB8GRhQ1Vb9s_DAFwZlfI_cNF_aa8T-BEHrNuZpUkZHqdUmmenzR0a2bBBMfW0T7JIqp0h89mdk8l9SWRGzI932caz3J3DFY1pHTr_IP_eWBv_jMt_yvUXpdlaxlGmb1vT4f7lsYtvqnmK4RHNBzW4BcQrcMytg97-n6sghDiL6rdFYXNy6K8W7qOP-j5PZaTLRD0zx3ZVuhoacv5DJCN8I',
    title: 'Autumn Walk',
    description: 'Walking through golden leaves.',
    date: 'Oct 12, 2023',
    location: 'Central Park',
    category: 'Nature',
    isFavorite: false,
  }
];

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'travel',
    name: 'Travel',
    icon: 'flight_takeoff',
    count: 124,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtsPbZwZOJ-PyT96_XxxSSuv5woQCZgcL4mUs3Hcn8OigLN-7d1DshEVzXcnJuUdyj8poTI1v2Xk-u5nMNge8aMoWWdBfA0WmeyY6RZSeaztQ3ZRCxKHlrEK1xbWQdDlpTtA1mxJAvJmh3HiMgOXJkF7OoXu3a4UpxdnxgGGLaXRqpshgRD_9KwsSwftj7T-Lqk7b7m-hm7g1h9h2H5Xurv_K9c7MVGFiBbwf5RiQphBM_A8p1CZJOm_ScnWgtimYD0GON1yQg2rk',
  },
  {
    id: 'family',
    name: 'Family',
    icon: 'family_restroom',
    count: 85,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSMuYPK6UXJq_48jsDCo0RYW_QzJG7TjH1HH8Y5UC1cZRVZ4F3WfnW36UvnXz0CJt99nyo8cb_zOAZeVeH04MDo5560A2ShyP64c_lHhOTwy-viDCxkBrTHW5Bq3_b_L-uie_zj3PS-I3DBFO48eY6CF4x8wW63KTKlzkpoWFy8uWag5QYCphoEVlZXdAfFmpfu89fsvuMfvZ1m_ZamEq6JP7iyD_H7KZsUIUv1Fc34-De6wB7kjRITEnmcKAc6rR8L39HvH6AJ8I',
  },
  {
    id: 'nature',
    name: 'Nature',
    icon: 'terrain',
    count: 210,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADHzIlM9UWRKPJttPNHZ3TGH1ZLI0Cy_2dSqSKBrALCq0awpDt6ZJS6c7km0gvyCj3isEc3DioSdfjcqVEBv6FgWmKeLBG0ZQweiskvV2GgTIxUO5xn2pYSk1uiCHle9vsBhZI7oAFWwYvKbGfXWxKaM3mxZWI0CKokevo_UIhiWuP8bT46C2vAdkEHqcOq8O381Doe1ueLnxYZdB2koRg8wAc-YkL-AnFlcfMFIxh7yNaTEHQNy4W4n9LQZaPpUzZBGSoTHH2Ajo',
  },
  {
    id: 'work',
    name: 'Work',
    icon: 'work',
    count: 42,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbvIflwSp7o9xXDShcYF2c1b-w_UwXoPzSvLQTeKtfGVQG_-_2H-VapEQbYeVUMl93r_E7cQA-y9XIr2DNNQzz-7WMKtAV3PsEmRikj6s0GhhJfi_gLWdZ7NSHWx-MEIPCRA0hlOGc4dl5Mtbg4muBEnuOfmYSap3AZ_OvJ0x_JcCBq3x72oFhgUTwxG6mEaG5VCDwrUEo6pk6SA7dWcKzu0J323RXIx2HryfuR5h-1oB6ebqh44CWBM-4d4xrwq-zH1_n-yXdPik',
  },
];

export const MOCK_ALBUMS: Album[] = [
  {
    id: 'recents',
    name: 'Recents',
    count: 1248,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYgt44CwFCquY1GpAsMf_RA2YE6KEDd-hAY-mN-Llu-8Shmrw6VAWEfS8ixZc173ifSa_I_0oYFWNppu8FeiUieUtW9Jqe0ewWODWDfW74oB8YRqpRWbRE_OaMBdQuURu32DI0-VJoclRIbFQ6fCbieNqrxt6wOOVLu3kqABLMnf3EKNSVQTPv38dHAv71IfKcTfEsSGv0B22PGqo9c-EXMPliQ1xJwZcb2Uim0t5aZsiYyeKLKnNfpzHqKHh0V6CpiefNYr9Un5k',
  },
  {
    id: 'favorites',
    name: 'Favorites',
    count: 450,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnfbs_PcP1cMm5KZfHEmZatHyeLqBlTSn5RraT2IRn0RjReuuJz2QGSvodU-3zMjRP3XmjaMpAchuwsZaV5oEPvttXYWdhHwus-ldHVKhJ9p1zfKvM9IYAZNjvHX0CFiYQnzLkRloPvfRjlS0JnoHc6m2rCo6YG93Yro4vFOnRAtDTCtsJtDc7_fN51qYJTDjQKlFuc4AAqtvSNOWRYfaaWz5yz6uH7q4jzscyw_Vjev5oTvoz_fdY23tDH5jb3RTBpduUz6Vq3ss',
    isFavorite: true,
  },
  {
    id: 'summer',
    name: 'Summer Vacay',
    count: 320,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmafypaQ3RMhK2VOikzqVu6cc1Ych0w9zDx6aahlquxDF8T_Z-G8V55GxGEZ40CsADcpauIsUwIr-daZHbkyH8Nz3GYJiIopisPqlB_P_if9F2468MTf2D17FrFJIFfuxB5spu2bEhTRpIUTJ3G3f_Ol2yFyx4wCS1n9RBZZx79Qes_WIx39HA8ig0h7cp08FKxDHrXHEpjFob3SuU-F26_5Tmm4N9nm1329WfW9dF4CD8Krto_gZHujEhr4weyvposmXHUtWq8gA',
  },
  {
    id: 'family-album',
    name: 'Family',
    count: 1100,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxT8ppjhwZxwJ_CeK_JR9ZLfMc9NkumPgDOanf-9_50dV-YdbhhUHlMzWfWGZVk74Tx0B6n8lLcqoxg4zFObevbIaugDPPGAmkBzBZKUKTOlJ-HVvru9uN-0uyPjCFaAAsSlfpFKSJD5zmV0vWjTiPFCfWBNABXxufhau-vPaIZpLfWEI83O64LW7dGzu4SaxDGniFrLbZj5WT7QhigdB7lMilglwO6j-nad6U89P5NCJXWS6lel2xfnrKA_ZsPDV6yueP_WDRqWM',
  },
  {
    id: 'selfies',
    name: 'Selfies',
    count: 85,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAzcCx7TODjP9nB3rt2BGrHZ5K59k-wGYehcfYd8y7CtcBUlPTHbFC8854AtFf6SziOZuDMdRqIrmxY72JKMA2IpBWp_DeDgQUgIMoAkIVWUQtpBVioRKwWlB3kji88Tm_ovloxlibtcSrx8Nyr9BG5e5evdH0nnq-6r97Fh1eME2Qh1Zqiiqh0GYvT_-yWjjAszi7Gslh6LZrEnPX5KwBdHun1S52Spq3fSPYak8oqX5aabdGcpZckyjDOI2Bw95R7lMWuQjWY28',
  },
  {
    id: 'hidden',
    name: 'Hidden',
    count: 12,
    imageUrl: '',
    isHidden: true,
  },
];
