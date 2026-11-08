import {airports} from '../data/airports.js';
const genericCabin='Kabin çantası ve kişisel eşyanın adet, ölçü ve ağırlık sınırlarını her taşıyıcı için ayrı kontrol et.';
export function cabinRule(trip,adapter){
 if(trip.airline==='TK')return `${trip.cabin==='business'?adapter.rules.cabinBusiness:adapter.rules.cabinEconomy} ${adapter.rules.personalItem}`;
 if(trip.airline!=='LH')return genericCabin;
 const personal='1 kişisel eşya: en fazla 40 × 30 × 15 cm. Kişisel eşya için burada kg hakkı türetilmez.';
 const exceptions='ABD çıkışında ve ABD içi devam uçuşlarının güvenlik kontrolünde en fazla 1 kabin çantası ve 1 kişisel eşya kabul edilir; ilave çanta güvenlikten önce teslim edilir. Hindistan ve bazı bölgesel uçuşlarda ikinci kabin çantası teslimi gerekebilir. Yerel/uçak tipi istisnalarını teyit et.';
 const unknown=`Paket, menzil veya etap hakkı teyit edilmeli; Economy Basic her durumda standart kabin çantası içermez. ${genericCabin} ${exceptions}`;
 if(trip.hasConnection)return unknown;
 const economy=['Economy Light (kısa/orta menzil)','Economy Comfort (kısa/orta menzil)','Economy Comfort Green (kısa/orta menzil)','Economy Flex (kısa/orta menzil)','Economy (uzun menzil)'];
 const business=['Business Comfort (kısa/orta menzil)','Business Comfort Green (kısa/orta menzil)','Business Flex (kısa/orta menzil)','Business (uzun menzil)'];
 if(trip.cabin==='economy'&&trip.fare==='Economy Basic (kısa/orta menzil)')return `Ek hak olmadan standart paket yalnız ${personal} Kabin çantası satın alımı veya uygun statü istisnası olabilir; bunları rezervasyondan doğrula, otomatik hak eklenmez.`;
 if(trip.cabin==='economy'&&economy.includes(trip.fare))return `1 kabin çantası: en fazla 8 kg; 55 × 40 × 23 cm. ${personal} ${exceptions}`;
 if(trip.cabin==='business'&&business.includes(trip.fare)){
  const country=airports[trip.origin]?.country;
  if(!country||country==='IN')return unknown;
  return `${country==='US'?'ABD çıkışı güvenlik sınırı: 1 kabin çantası':'Paketin genel sınırı: 2 kabin çantası'}, her biri en fazla 8 kg; 55 × 40 × 23 cm. ${personal} ${exceptions}`;
 }
 return unknown;
}
