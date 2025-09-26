import { legoProducts } from './legoProducts';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  stock?: number;
  url: string;
  source?: string;
  scrapedAt?: string;
}

export const categories = [
  { name: 'All', emoji: '🛍️' },
  { name: 'Electronics', emoji: '📱' },
  { name: 'Fashion', emoji: '👕' },
  { name: 'Appliances', emoji: '🏠' },
  { name: 'Shoes', emoji: '👟' },
  { name: 'Toys', emoji: '🧸' },
  { name: 'Sunglasses', emoji: '🕶️' },
  { name: 'Watches', emoji: '⌚' },
  { name: 'Gaming', emoji: '🎮' },
  { name: 'Furniture', emoji: '🪑' },
];

export const products: Product[] = [
  {
    "id": "dressup_1_8_5081",
    "name": "შორტი",
    "price": 59.95,
    "originalPrice": 99.95,
    "discount": 40,
    "category": "Fashion",
    "image": "https://media.dressup.ge/1934005-home_default/only-sons-onstel-visc-lin-shorts-0075-cs.webp",
    "description": "შორტი",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://dressup.ge/ka/შორტი/349198-2923966-only-sons-onstel-visc-lin-shorts-0075-cs.html#/1-ზომა-s",
    "source": "Dressup.ge",
    "scrapedAt": "2025-09-26T23:58:43.001822"
  },
  {
    "id": "dressup_2_8_7536",
    "name": "კაბა",
    "price": 179.95,
    "originalPrice": 299.95,
    "discount": 40,
    "category": "Fashion",
    "image": "https://media.dressup.ge/1716993-home_default/noisy-may-nmsommer-2-4-broderie-maxi-dress-wvn.webp",
    "description": "კაბა",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://dressup.ge/ka/qalis-kaba/320733-2424279-noisy-may-nmsommer-2-4-broderie-maxi-dress-wvn.html#/2-ზომა-m",
    "source": "Dressup.ge",
    "scrapedAt": "2025-09-26T23:59:27.613195"
  },
  {
    "id": "dressup_3_8_6036",
    "name": "მაისური",
    "price": 71.95,
    "originalPrice": 119.95,
    "discount": 40,
    "category": "Fashion",
    "image": "https://media.dressup.ge/1708176-home_default/vero-moda-vmremy-sl-boatneck-top-vma.webp",
    "description": "მაისური",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://dressup.ge/ka/მაისური/318252-2417082-vero-moda-vmremy-sl-boatneck-top-vma.html#/2-ზომა-m",
    "source": "Dressup.ge",
    "scrapedAt": "2025-09-27T00:00:12.863358"
  },
  {
    "id": "dressup_4_8_5081",
    "name": "შორტი",
    "price": 101.95,
    "originalPrice": 169.95,
    "discount": 40,
    "category": "Fashion",
    "image": "https://media.dressup.ge/1706286-home_default/selected-homme-slhregular-brody-linen-shorts-noos.webp",
    "description": "შორტი",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://dressup.ge/ka/შორტი/317868-2413734-selected-homme-slhregular-brody-linen-shorts-noos.html#/3-ზომა-l",
    "source": "Dressup.ge",
    "scrapedAt": "2025-09-27T00:00:58.800298"
  },
  {
    "id": "dressup_5_8_6036",
    "name": "მაისური",
    "price": 59.95,
    "originalPrice": 99.95,
    "discount": 40,
    "category": "Fashion",
    "image": "https://media.dressup.ge/1599580-home_default/vila-vishem-v-neck-2-4-glitter-knit-top.webp",
    "description": "მაისური",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://dressup.ge/ka/მაისური/302753-2343036-vila-vishem-v-neck-2-4-glitter-knit-top.html#/1-ზომა-s",
    "source": "Dressup.ge",
    "scrapedAt": "2025-09-27T00:01:44.859541"
  },
  {
    "id": "dressup_6_8_2086",
    "name": "ქვედაბოლო",
    "price": 107.95,
    "originalPrice": 179.95,
    "discount": 40,
    "category": "Fashion",
    "image": "https://media.dressup.ge/1596738-home_default/object-objaya-hw-midi-skirt-138.webp",
    "description": "ქვედაბოლო",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://dressup.ge/ka/qalis_qvedabolo/302228-2340327-object-objaya-hw-midi-skirt-138.html#/1-ზომა-s",
    "source": "Dressup.ge",
    "scrapedAt": "2025-09-27T00:02:30.464079"
  },
  {
    "id": "mihouse_1_1560_9704",
    "name": "ფეხსაგები ზომა 40*60 MH-6929",
    "price": 7.2,
    "originalPrice": 9.0,
    "discount": 20,
    "category": "General",
    "image": "https://mihouse.ge/image/cache/catalog/products/00-00031596-1-228x228.JPG",
    "description": "ფეხსაგები ზომა 40*60 MH-6929",
    "rating": 4.5,
    "reviews": 0,
    "url": "http://mihouse.ge/index.php?route=product/product&product_id=30300&page=1&limit=100",
    "source": "Mihouse.ge",
    "scrapedAt": "2025-09-26T22:16:49.490830"
  },
  {
    "id": "mihouse_1_1567_3576",
    "name": "ტაფა 36სმ MH-30485",
    "price": 51.1,
    "originalPrice": 72.0,
    "discount": 29,
    "category": "General",
    "image": "https://mihouse.ge/image/cache/catalog/products/00-00057153-1-228x228.jpg",
    "description": "ტაფა 36სმ MH-30485",
    "rating": 4.5,
    "reviews": 0,
    "url": "http://mihouse.ge/index.php?route=product/product&product_id=56381&page=1&limit=100",
    "source": "Mihouse.ge",
    "scrapedAt": "2025-09-26T22:16:49.492914"
  },
  {
    "id": "mihouse_1_1574_8177",
    "name": "ტაფა 20*4.5სმ MH-30606",
    "price": 22.7,
    "originalPrice": 32.0,
    "discount": 29,
    "category": "General",
    "image": "https://mihouse.ge/image/cache/catalog/products/00-00057160-1-228x228.jpg",
    "description": "ტაფა 20*4.5სმ MH-30606",
    "rating": 4.5,
    "reviews": 0,
    "url": "http://mihouse.ge/index.php?route=product/product&product_id=56371&page=1&limit=100",
    "source": "Mihouse.ge",
    "scrapedAt": "2025-09-26T22:16:49.493948"
  },
  {
    "id": "mihouse_1_1581_4523",
    "name": "ხის თასი, 20 * 7.5სმ MH-34111",
    "price": 38.0,
    "originalPrice": 46.0,
    "discount": 17,
    "category": "General",
    "image": "https://mihouse.ge/image/cache/catalog/products/00-00058522-1-228x228.jpg",
    "description": "ხის თასი, 20 * 7.5სმ MH-34111",
    "rating": 4.5,
    "reviews": 0,
    "url": "http://mihouse.ge/index.php?route=product/product&product_id=57953&page=1&limit=100",
    "source": "Mihouse.ge",
    "scrapedAt": "2025-09-26T22:16:49.496018"
  },
  {
    "id": "mihouse_1_1588_5112",
    "name": "საწური .ზომა: 18სმ, 304 უჟანგავი ფოლადი,MH-34000",
    "price": 9.1,
    "originalPrice": 10.7,
    "discount": 14,
    "category": "General",
    "image": "https://mihouse.ge/image/cache/catalog/products/00-00058218-1-228x228.jpg",
    "description": "საწური .ზომა: 18სმ, 304 უჟანგავი ფოლადი,MH-34000",
    "rating": 4.5,
    "reviews": 0,
    "url": "http://mihouse.ge/index.php?route=product/product&product_id=58034&page=1&limit=100",
    "source": "Mihouse.ge",
    "scrapedAt": "2025-09-26T22:16:49.498060"
  },
  {
    "id": "mihouse_1_1595_4490",
    "name": "საწური,ზომა: 14სმ,MH-34008",
    "price": 5.4,
    "originalPrice": 6.3,
    "discount": 14,
    "category": "General",
    "image": "https://mihouse.ge/image/cache/catalog/products/00-00058224-1-228x228.jpg",
    "description": "საწური,ზომა: 14სმ,MH-34008",
    "rating": 4.5,
    "reviews": 0,
    "url": "http://mihouse.ge/index.php?route=product/product&product_id=58268&page=1&limit=100",
    "source": "Mihouse.ge",
    "scrapedAt": "2025-09-26T22:16:49.499601"
  },
  {
    "id": "roniko_1_1_5991",
    "name": "მზის სათვალე – Emilio Pucci 0094",
    "price": 94.0,
    "originalPrice": 560.0,
    "discount": 83,
    "category": "Sunglasses",
    "image": "https://roniko.ge/wp-content/uploads/2024/02/mzis-sathvale-Emilio-Pucci-0094-01A-350x350.jpg",
    "description": "მზის სათვალე – Emilio Pucci 0094",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://roniko.ge/პროდუქცია/sathvaleebi-ka/mzis-sathvaleebi-2/mzis-satvale-emilio-pucci-0094/",
    "source": "Roniko.ge",
    "scrapedAt": "2025-09-26T23:06:04.423961"
  },
  {
    "id": "roniko_1_2_5858",
    "name": "მზის სათვალე – Emilio Pucci 0111",
    "price": 111.0,
    "originalPrice": 485.0,
    "discount": 77,
    "category": "Sunglasses",
    "image": "https://roniko.ge/wp-content/uploads/2024/02/mzis-sathvale-Emilio-Pucci-0111-01A-350x350.jpg",
    "description": "მზის სათვალე – Emilio Pucci 0111",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://roniko.ge/პროდუქცია/sathvaleebi-ka/mzis-sathvaleebi-2/mzis-satvale-emilio-pucci-0111/",
    "source": "Roniko.ge",
    "scrapedAt": "2025-09-26T23:06:04.427074"
  },
  {
    "id": "roniko_1_3_9578",
    "name": "მზის სათვალე – DSQUARED 0276",
    "price": 276.0,
    "originalPrice": 560.0,
    "discount": 50,
    "category": "Sunglasses",
    "image": "https://roniko.ge/wp-content/uploads/2024/02/mzis-sathvale-DSQUARED-0276-16T-350x350.jpg",
    "description": "მზის სათვალე – DSQUARED 0276",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://roniko.ge/პროდუქცია/sathvaleebi-ka/mzis-sathvaleebi-2/mzis-satvale-dsquared-0276/",
    "source": "Roniko.ge",
    "scrapedAt": "2025-09-26T23:06:04.429250"
  },
  {
    "id": "roniko_1_4_1584",
    "name": "მზის სათვალე – DSQUARED 0242",
    "price": 242.0,
    "originalPrice": 560.0,
    "discount": 56,
    "category": "Sunglasses",
    "image": "https://roniko.ge/wp-content/uploads/2024/02/mzis-sathvale-DSQUARED-0242-02N-350x350.jpg",
    "description": "მზის სათვალე – DSQUARED 0242",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://roniko.ge/პროდუქცია/sathvaleebi-ka/mzis-sathvaleebi-2/mzis-satvale-dsquared-0242/",
    "source": "Roniko.ge",
    "scrapedAt": "2025-09-26T23:06:04.431377"
  },
  {
    "id": "roniko_1_5_5667",
    "name": "მზის სათვალე – DSQUARED 0240",
    "price": 240.0,
    "originalPrice": 485.0,
    "discount": 50,
    "category": "Sunglasses",
    "image": "https://roniko.ge/wp-content/uploads/2024/02/mzis-sathvale-DSQUARED-0240-01B-350x350.jpg",
    "description": "მზის სათვალე – DSQUARED 0240",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://roniko.ge/პროდუქცია/sathvaleebi-ka/mzis-sathvaleebi-2/mzis-satvale-dsquared-0240/",
    "source": "Roniko.ge",
    "scrapedAt": "2025-09-26T23:06:04.433455"
  },
  {
    "id": "roniko_1_6_6886",
    "name": "მზის სათვალე – DSQUARED 0239",
    "price": 239.0,
    "originalPrice": 560.0,
    "discount": 57,
    "category": "Sunglasses",
    "image": "https://roniko.ge/wp-content/uploads/2024/02/mzis-sathvale-DSQUARED-0239-52A-350x350.jpg",
    "description": "მზის სათვალე – DSQUARED 0239",
    "rating": 4.5,
    "reviews": 0,
    "url": "https://roniko.ge/პროდუქცია/sathvaleebi-ka/mzis-sathvaleebi-2/mzis-satvale-dsquared-0239/",
    "source": "Roniko.ge",
    "scrapedAt": "2025-09-26T23:06:04.437168"
  }
];

// Combine all products including Lego products
export const allProducts: Product[] = [...products, ...legoProducts];