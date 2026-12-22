/**
 * TDB101 Turk Dili I — Final ve Tum Donem Soru Bankasi
 * 200 Dengeli 5 Sikli Soru (120 Final Cekirdek + 80 Vize/Tum Donem)
 * A-E Dagilimi: Tam [40, 40, 40, 40, 40]
 * 6 Sabit 100 Puanlik Sinav Provasi (Prova 6: 2022-2023 ASÜ Cikmis Sinav A Grubu)
 */

const FINAL_QUESTION_BANK = [
  {
    "id": "n01",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Genel Boşluk Kuralı",
    "source": "Noktalama Slayt 2",
    "question": "Noktalama işaretlerinin boşluk kullanımıyla ilgili aşağıdaki yargılardan hangisi doğrudur?",
    "options": [
      "Tırnaktan sonra asla boşluk bırakılmaz.",
      "Tüm işaretler kelimeden ayrı yazılır.",
      "Noktadan sonra boşluk bırakılmadan yazılır.",
      "Virgülden önce bir harf boşluğu bırakılır.",
      "Yalnız kesmeden sonra boşluk verilmez."
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 2: Nokta, virgül, noktalı virgül, iki nokta, üç nokta, soru, ünlem, tırnak, ayraç ve kesme işaretleri ait oldukları kelimelere bitişik yazılır ve kesme dışındaki işaretlerden sonra bir harf boşluğu ara verilir."
  },
  {
    "id": "n02",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Sıralı Sayılarda Kullanım",
    "source": "Noktalama Slayt 4",
    "question": "Aşağıdaki ifadelerin hangisinde noktanın kullanımı TDK kurallarına ve ders slaytlarına uygundur?",
    "options": [
      "Sınavda 3, 4 ve 7. sorular iptal edildi",
      "Toplantı saat 13:00’te başlayacaktır",
      "XII. – XIV. yüzyıllar arasında",
      "29. Mayıs. 1453 tarihinde fetih yapıldı",
      "Yönetmeliğin 3., 4. ve 7. maddeleri"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 4: Arka arkaya sıralanan ve virgül veya çizgiyle ayrılan rakamlardan yalnızca sonuncu rakamdan sonra nokta konur: '3, 4 ve 7. maddeler'; 'XII – XIV. yüzyıllar'. Yazıyla yazılan ay adında nokta olmaz, saatte nokta kullanılır."
  },
  {
    "id": "n03",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Tarihte Ay Adı Uyarısı",
    "source": "Noktalama Slayt 4",
    "question": "Aşağıdaki tarih yazımlarından hangisi doğrudur?",
    "options": [
      "29.X.1923 (noktalı)",
      "29. Mayıs. 1453 (noktalı)",
      "29.Ekim 1923 (boşluksuz)",
      "29 Mayıs. 1453 (noktalı)",
      "29. Ekim. 1923 (noktalı)"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 4 UYARI: Tarihlerde gün, ay ve yılı gösteren sayılar arasına nokta konur (29.5.1453, 29.X.1923). Ay adları yazıyla yazılırsa ay adından önce ve sonra nokta kullanılmaz (29 Mayıs 1453)."
  },
  {
    "id": "n04",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Saat ve Dakika Gösterimi",
    "source": "Noktalama Slayt 5",
    "question": "Saat ve dakika gösteren sayıların doğru yazımı aşağıdakilerden hangisidir?",
    "options": [
      "Tren 09.15’de kalktı, toplantı 13.00’da başladı.",
      "Tren 09,15’te kalktı, toplantı 13,00’da başladı.",
      "Tren 09:15’de kalktı, toplantı 13.00’de başladı.",
      "Tren 09:15’te kalktı, toplantı 13:00’te başladı.",
      "Tren 09.15’te kalktı, toplantı 13.00’te başladı."
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 5: Saat ve dakika gösteren sayıları birbirinden ayırmak için iki nokta değil nokta konur: 'Tren 09.15’te kalktı. Toplantı 13.00’te başladı.'"
  },
  {
    "id": "n05",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Kitap Künyesi Sonu",
    "source": "Noktalama Slayt 5",
    "question": "“Agâh Sırrı Levend, Türk Dilinde Gelişme ve Sadeleşme Evreleri, TDK Yayınları, Ankara, 1960( )” künyesinin sonuna hangi işaret konur?",
    "options": [
      "Nokta (.)",
      "Üç nokta (...)",
      "Virgül (,)",
      "Noktalı virgül (;)",
      "İki nokta (:)"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 5: Kitap, dergi vb.nin künyelerinin sonuna nokta konur."
  },
  {
    "id": "n06",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Kısaltmalar",
    "source": "Noktalama Slayt 3",
    "question": "Aşağıdaki kısaltmalardan hangisinin sonunda nokta kullanılması ders slaytlarına göre doğrudur?",
    "options": [
      "TDK.",
      "Alb.",
      "TBMM.",
      "ABD.",
      "BM."
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 3: Alb., Dr., Yrd. Doç., Prof., Cad., Sok., s., sf., vb., Alm., Ar., İng. gibi kısaltmaların sonuna nokta konur. TDK, TBMM, ABD, BM gibi büyük harfli kısaltmalarda nokta kullanılmaz."
  },
  {
    "id": "n07",
    "scope": "final",
    "category": "noktalama",
    "topic": "Nokta — Üçlü Gruplama ve Çarpma",
    "source": "Noktalama Slayt 5",
    "question": "Aşağıdakilerden hangisi noktanın slaytlarda belirtilen görevlerinden biri değildir?",
    "options": [
      "Sıra bildiren sayılardan sonra gelmek",
      "Genel ağ adreslerinde bölümleri ayırmak",
      "Matematikte çarpma işareti yerine geçmek",
      "Dört ve çok basamaklı sayıları üçlü ayırmak",
      "Kesirli sayılarda tam kısmı ayırmak"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 5 ve 10: Sayıların yazılışında kesirleri ayırmak için nokta değil virgül kullanılır (38,6; 0,45). Diğer dördü noktanın görevleridir."
  },
  {
    "id": "n08",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Eş Görevli Sözcükler",
    "source": "Noktalama Slayt 6",
    "question": "“Sessiz dereler( ) solgun ağaçlar( ) sarı güller” dizesinde virgül hangi görevle kullanılmıştır?",
    "options": [
      "Ara sözü cümleden ayırmak",
      "Anlam karışıklığını önlemek",
      "Eş görevli grupları ayırmak",
      "Tırnaksız alıntıyı belirtmek",
      "Uzun cümlede özneyi ayırmak"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 6: Birbiri ardınca sıralanan eş görevli kelime ve kelime gruplarının arasına virgül konur."
  },
  {
    "id": "n09",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Uzun Cümlede Özne",
    "source": "Noktalama Slayt 7",
    "question": "“Saniye Hanımefendi, merdivenlerde oğlunun ayak seslerini duyar duymaz...” cümlesinde ilk virgülün görevi nedir?",
    "options": [
      "Sıralı cümleleri ayırmak",
      "Ara cümlenin başını göstermek",
      "Tekrarlanan sözleri ayırmak",
      "Uzak düşmüş özneyi belirtmek",
      "Hitap sözünden sonra gelmek"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 7: Uzun cümlelerde yüklemden uzak düşmüş olan özneyi belirtmek için virgülden yararlanılır."
  },
  {
    "id": "n10",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Anlam Karışıklığını Önleme",
    "source": "Noktalama Slayt 9",
    "question": "“Bu gece, eğlenceleri içlerine sinmedi.” cümlesinde virgül hangi işlevle kullanılmıştır?",
    "options": [
      "Ara sözü belirtmek",
      "Anlam karışıklığını önlemek",
      "Tekrarı güçlendirmek",
      "Sıralı cümleleri ayırmak",
      "Zarf-fiil öbeklerini ayırmak"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 9: Bir kelimenin kendisinden sonra gelen kelimeyle yapı/anlam bağlantısı olmadığını göstermek ve anlam karışıklığını önlemek için virgül konur."
  },
  {
    "id": "n11",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Ret, Kabul, Teşvik",
    "source": "Noktalama Slayt 9",
    "question": "“Peki, gideriz.” ve “Haydi, geç kalıyoruz.” cümlelerindeki virgülün görevi hangisidir?",
    "options": [
      "Hitap sözünden sonra gelmek",
      "Ret, kabul, teşvikten sonra gelmek",
      "Özne olan işaret zamirini ayırmak",
      "Sıralı bağımsız cümleleri ayırmak",
      "Tırnaksız alıntı cümlesini ayırmak"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 9: Kendisinden sonraki cümleye bağlı olarak ret, kabul ve teşvik bildiren hayır, yok, evet, peki, pekâlâ, tamam, olur, hayhay, başüstüne, öyle, haydi, elbette sözlerinden sonra virgül konur."
  },
  {
    "id": "n12",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Zarf-Fiil Kuralı ve Uyarısı",
    "source": "Noktalama Slayt 10–11",
    "question": "Aşağıdaki cümlelerin hangisinde zarf-fiil ekinden sonra virgül kullanımı DOĞRUDUR?",
    "options": [
      "Bahçede buluştukça, uzun uzun sohbet ederdik.",
      "Meydanlığa varmadan, iki kez etrafa baktı.",
      "Karara varıp, dikkatli bakarak konuştu.",
      "Yemeği bitirip, hemen dışarıya çıktı.",
      "Köyden kaçıp da, başka yerde çalışmadı."
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 10–11: Tek bir zarf-fiil eki almış kelimeden sonra virgül konmaz; ancak art arda gelen zarf-fiil eki almış kelimelerden sonra virgül konur ('varıp, ... bakarak konuştu')."
  },
  {
    "id": "n13",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Tek Zarf-Fiil Yasağı",
    "source": "Noktalama Slayt 11",
    "question": "Aşağıdaki cümlelerin hangisinde noktalama yanlışı yapılmıştır?",
    "options": [
      "Adana’ya yarın gideceğim, dedi.",
      "Bu, benim gibi yazarlar için kolay olmaz.",
      "Okula giderken, yolda arkadaşına rastladı.",
      "Efendiler, bilirsiniz ki hayat mücadeledir.",
      "Akşam, yine akşam, yine akşam!"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 11 UYARI: Metin içinde tek başına zarf-fiil eki (-ken, -ıp, -meden, -dıkça) almış kelimelerden sonra virgül konmaz."
  },
  {
    "id": "n14",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Özne Olan bu, şu, o",
    "source": "Noktalama Slayt 11",
    "question": "“O, eski defterleri çoktan kapatmış, Osmanlıya kucağını açmıştı.” cümlesinde “O” zamirinden sonra virgül konmasının sebebi nedir?",
    "options": [
      "Kendisinden sonra özel ad gelmesi",
      "Hitap bildiren bir sözcük olması",
      "Tekrarlanan kelime grubunu ayırması",
      "Eş görevli sözcükleri sıralaması",
      "Özne olan işaret zamiri olması"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 11: Özne olarak kullanıldıklarında bu, şu, o zamirlerinden sonra virgül konur."
  },
  {
    "id": "n15",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Soyadı Önde Künye",
    "source": "Noktalama Slayt 12",
    "question": "Künyede yazarın soyadı önce yazıldığında doğru noktalama hangisidir?",
    "options": [
      "ERGİN; Muharrem, Dede Korkut Kitabı, Ankara, 1958.",
      "ERGİN Muharrem, Dede Korkut Kitabı, Ankara, 1958.",
      "ERGİN, Muharrem; Dede Korkut Kitabı, Ankara, 1958.",
      "ERGİN, Muharrem, Dede Korkut Kitabı, Ankara, 1958.",
      "ERGİN: Muharrem, Dede Korkut Kitabı, Ankara, 1958."
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 12: Künyelerde yazar, eser, basımevi vb. maddelerden sonra virgül konur; yazarın soyadı önce yazılmışsa soyadından sonra da virgül konur."
  },
  {
    "id": "n16",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Bağlaç Öncesi/Sonrası Yasağı",
    "source": "Noktalama Slayt 12",
    "question": "Aşağıdaki cümlelerin hangisinde virgül YANLIŞ kullanılmıştır?",
    "options": [
      "Fırtınadan, soğuktan, karanlıktan bıktım.",
      "Bahçe kapısını açtı. Sermet Bey’e, – Gel, dedi.",
      "Sabaha kadar uyuyamadı, ve dışarı çıktı.",
      "Zemin kırmızıya dönünce, bir anlığına, durdu.",
      "Olur, ben de size katılırım."
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 12 UYARI: Metin içinde ve, veya, yahut, ya ... ya bağlaçlarından önce de sonra da virgül konmaz."
  },
  {
    "id": "n17",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Tekrarlı Bağlaçlar Yasağı",
    "source": "Noktalama Slayt 13",
    "question": "Aşağıdaki cümlelerin hangisinde tekrarlı bağlaçlarla ilgili noktalama YANLIŞI vardır?",
    "options": [
      "Gerek nesirde, gerek nazımda yenilik var.",
      "Ne kız verir ne dünürü küstürür.",
      "Bu kurallar bugün de yarın da geçerlidir.",
      "Hem gider hem ağlar.",
      "Ya bu deveyi gütmeli ya bu diyardan gitmeli."
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 13 UYARI: Tekrarlı bağlaçlardan (hem...hem, ya...ya, gerek...gerek, ister...ister, ne...ne, de...de) önce ve sonra virgül konmaz."
  },
  {
    "id": "n18",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — da/de Bağlacı Yasağı",
    "source": "Noktalama Slayt 13",
    "question": "Aşağıdaki cümlelerin hangisinde “da / de” bağlacından sonra virgül kullanımı YANLIŞTIR?",
    "options": [
      "Lisanımız da kafamız düzelince düzelecek.",
      "Lisanımız da, kafamız da düzelecek.",
      "Sen de bizimle gelirsen seviniriz.",
      "İmlamız düzelince o da düzelecek.",
      "Bu kurallar bugün de yarın da geçerlidir."
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 13 UYARI: Cümlede pekiştirme ve bağlama görevinde kullanılan da / de bağlacından sonra virgül konmaz."
  },
  {
    "id": "n19",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — mı/mi Zarf-Fiil Yasağı",
    "source": "Noktalama Slayt 14",
    "question": "“Ben aç yattım mı kötü kötü rüyalar görürüm.” cümlesinde “mı” ekinden sonra neden virgül konmaz?",
    "options": [
      "Gerçek bir soru cümlesi olduğu için",
      "Cümlede iki virgüllü ara söz bulunduğu için",
      "-ınca anlamlı zarf-fiil olduğu için",
      "Tekrarlı bir bağlaç görevi gördüğü için",
      "Yüklem cümlenin sonunda yer almadığı için"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 14 UYARI: Metin içinde -ınca / -ince anlamıyla zarf-fiil görevinde kullanılan mı / mi ekinden sonra virgül konmaz."
  },
  {
    "id": "n20",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Şart Eki Yasağı",
    "source": "Noktalama Slayt 14",
    "question": "Aşağıdaki cümlelerin hangisinde şart ekinden sonra virgül kullanılarak hata yapılmıştır?",
    "options": [
      "Köyde kim çaresiz kalırsa, kimin işi bozulursa gider.",
      "Sevgili Kardeşim, mektubunu yeni aldım.",
      "Umduk, bekledik, düşündük.",
      "Gör gözlerinle de aklın yatarsa, anlatıver millete.",
      "Hayır, bu teklifi kabul edemem."
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 14 UYARI: Tek başına şart ekinden (-sa/-se) sonra virgül konmaz ('aklın yatarsa anlatıver'). A şıkkında iki şartlı söz grubu eş görevli olarak sıralandığından virgül doğrudur."
  },
  {
    "id": "n21",
    "scope": "final",
    "category": "noktalama",
    "topic": "Virgül — Konuşma Çizgisi Öncesi/Sonrası",
    "source": "Noktalama Slayt 8–9",
    "question": "“– Bu akşam Datça’ya gidiyor musunuz( ) diye sordu.” ve “Bahçe kapısını açtı. Sermet Bey’e( ) – Bu anahtar köşkü de açar, dedi.” cümlelerinde parantez içlerine sırasıyla ne gelir?",
    "options": [
      "( , ) ve ( , )",
      "( , ) ve ( : )",
      "( ? ) ve ( : )",
      "( ? ) ve ( , )",
      "( . ) ve ( ; )"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 8–9: Konuşma çizgisinden sonraki alıntı cümlesinin bitimine virgül konur; edebî eserlerde konuşma bölümünden önceki ifadenin sonuna da (Ömer Seyfettin örneğindeki gibi) virgül konabilir."
  },
  {
    "id": "n22",
    "scope": "final",
    "category": "noktalama",
    "topic": "Noktalı Virgül — Tür ve Takım Ayrımı",
    "source": "Noktalama Slayt 15",
    "question": "“Türkiye, İngiltere, Azerbaycan( ) Ankara, Londra, Bakü.” cümlesinde ayraç içine hangi işaret gelmelidir?",
    "options": [
      "Virgül ( , ) işareti",
      "Noktalı virgül (;)",
      "İki nokta ( : ) işareti",
      "Üç nokta ( ... ) işareti",
      "Kısa çizgi ( – ) işareti"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 15: Cümle içinde virgüllerle ayrılmış tür veya takımları birbirinden ayırmak için noktalı virgül konur."
  },
  {
    "id": "n23",
    "scope": "final",
    "category": "noktalama",
    "topic": "Noktalı Virgül — Virgüllü Sıralı Cümleler",
    "source": "Noktalama Slayt 15",
    "question": "“At ölür( ) meydan kalır( ) yiğit ölür( ) şan kalır.” atasözünde ayraçlara sırasıyla hangi işaretler konmalıdır?",
    "options": [
      "( , ) ( , ) ( , )",
      "( , ) ( ; ) ( , )",
      "( , ) ( : ) ( , )",
      "( ; ) ( , ) ( ; )",
      "( : ) ( ; ) ( : )"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 15: Ögeleri arasında virgül bulunan sıralı cümleleri birbirinden ayırmak için noktalı virgül konur."
  },
  {
    "id": "n24",
    "scope": "final",
    "category": "noktalama",
    "topic": "Noktalı Virgül — Eş Değer Ögeli Cümlede Özne",
    "source": "Noktalama Slayt 15",
    "question": "“Yeni usul şiirimiz( ) zevksiz, köksüz, acemice görünüyordu.” cümlesinde ayraç içine neden noktalı virgül konur?",
    "options": [
      "Ardından örnekler sıralanmaya başladığı için",
      "Cümledeki ara sözün başlangıcını gösterdiği için",
      "Kendisiyle ilgili açıklama başladığı için",
      "Yüklemde doğrudan alıntı söz yer aldığı için",
      "Eş değer virgüllü ögeler olduğu için"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 15: İkiden fazla eş değer ögeler arasında virgül bulunan cümlelerde özneyi ayırmak için özneden sonra noktalı virgül konabilir."
  },
  {
    "id": "n25",
    "scope": "final",
    "category": "noktalama",
    "topic": "Noktalı Virgül — Karıştırılan Görev",
    "source": "Noktalama Slayt 15–16",
    "question": "Aşağıdaki durumların hangisinde noktalı virgül değil, İKİ NOKTA kullanılmalıdır?",
    "options": [
      "Virgülle ayrılmış kız ve erkek adlarını ayırırken",
      "Örnek verilecek cümlenin hemen sonunda",
      "Ülke ve başkent takımlarını ayırırken",
      "Virgüllü iki sıralı cümleyi ayırırken",
      "Virgüllü çok sıfatlı cümlede özneden sonra"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 15–16: Kendisiyle ilgili örnek veya açıklama verilecek cümlenin sonuna noktalı virgül değil iki nokta (:) konur."
  },
  {
    "id": "n26",
    "scope": "final",
    "category": "noktalama",
    "topic": "Noktalı Virgül — Uygulama",
    "source": "Noktalama Slayt 15",
    "question": "“Sevinçten, heyecandan içim içime sığmıyor( ) bağırmak, kahkahalar atmak, ağlamak istiyorum.” cümlesinde ayraç yerine hangisi gelir?",
    "options": [
      "İki nokta ( : ) işareti",
      "Kısa çizgi ( – ) işareti",
      "Noktalı virgül (;)",
      "Virgül ( , ) işareti",
      "Nokta ( . ) işareti"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 15: Ögeleri arasında virgül bulunan iki sıralı cümleyi birbirinden ayırmak için noktalı virgül kullanılır."
  },
  {
    "id": "n27",
    "scope": "final",
    "category": "noktalama",
    "topic": "İki Nokta — Ses Bilgisinde Uzun Ünlü",
    "source": "Noktalama Slayt 16",
    "question": "İki noktanın “a:ile, ka:til, usu:le, i:cat” örneklerindeki görevi nedir?",
    "options": [
      "Hece sınırını göstermek",
      "Uzun ünlüyü göstermek",
      "Yumuşamaya aykırılığı belirtmek",
      "Ünlü düşmesini işaretlemek",
      "Vurgulu heceyi ayırt etmek"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 16: İki nokta ses bilgisinde uzun ünlüyü göstermek için kullanılır."
  },
  {
    "id": "n28",
    "scope": "final",
    "category": "noktalama",
    "topic": "İki Nokta — Açıklama Cümlesi",
    "source": "Noktalama Slayt 16",
    "question": "“Kendimi takdim edeyim( ) Meclis kâtiplerindenim.” cümlesinde parantez içine hangi işaret getirilmelidir?",
    "options": [
      "Kısa çizgi (-)",
      "Virgül (,)",
      "Noktalı virgül (;)",
      "İki nokta (:)",
      "Üç nokta (...)"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 16: Kendisiyle ilgili açıklama verilecek cümlenin sonuna iki nokta konur."
  },
  {
    "id": "n29",
    "scope": "final",
    "category": "noktalama",
    "topic": "İki Nokta — Karşılıklı Konuşma",
    "source": "Noktalama Slayt 17",
    "question": "Tiyatro ve diyaloglarda “Bilge Kağan( ) Türklerim, işitin!” örneğinde konuşan kişiden sonra ne konur?",
    "options": [
      "Kısa çizgi (-)",
      "Ünlem (!)",
      "İki nokta (:)",
      "Virgül (,)",
      "Noktalı virgül (;)"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 17: Karşılıklı konuşmalarda konuşan kişiyi belirten sözlerden sonra iki nokta konur."
  },
  {
    "id": "n30",
    "scope": "final",
    "category": "noktalama",
    "topic": "İki Nokta — Örnek Sıralama",
    "source": "Noktalama Slayt 16",
    "question": "“Millî Edebiyat akımının temsilcilerinden bir kısmını sıralayalım( ) Ömer Seyfettin, Halide Edip Adıvar, Ziya Gökalp...” cümlesinde ayraç yerine ne gelir?",
    "options": [
      "İki nokta (:)",
      "Noktalı virgül (;)",
      "Virgül (,)",
      "Tırnak (“)",
      "Üç nokta (...)"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 16: Kendisiyle ilgili örnek verilecek cümlenin sonuna iki nokta konur."
  },
  {
    "id": "n31",
    "scope": "final",
    "category": "noktalama",
    "topic": "Üç Nokta — Ünlem/Soru Sonrası Uyarı",
    "source": "Noktalama Slayt 21",
    "question": "“Gök ekini biçer gibi( ) Başaklar daha dolmadan.” ve “Nasıl da akşam oldu( )” cümlelerinde parantezlere aşağıdakilerden hangisi getirilmelidir?",
    "options": [
      "( !.. ) ve ( ?.. )",
      "( ! ) ve ( ? ) biçiminde",
      "( !... ) ve ( ?... )",
      "( ... ) ve ( ... )",
      "( !. ) ve ( ?. ) biçiminde"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 21 UYARI: Ünlem ve soru işaretinden sonra üç nokta yerine iki nokta konulması yeterlidir: '!..' ve '?..'."
  },
  {
    "id": "n32",
    "scope": "final",
    "category": "noktalama",
    "topic": "Üç Nokta — Kaba Söz / Gizlenen Bölüm",
    "source": "Noktalama Slayt 19",
    "question": "“Arabacı B( )’a yaklaştığını söylüyor...” cümlesinde ayraç içine ne konmalıdır?",
    "options": [
      "İki nokta ( .. ) işareti",
      "Kısa çizgi ( – ) işareti",
      "Tek nokta ( . ) işareti",
      "Kesme işareti ( ’ ) simgesi",
      "Üç nokta (...)"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 19: Kaba sayıldığı için veya başka bir sebepten dolayı açık yazılmak istenmeyen kelime ve bölümlerin yerine üç nokta konur."
  },
  {
    "id": "n33",
    "scope": "final",
    "category": "noktalama",
    "topic": "Üç Nokta — Alıntı Baş/Son Eksiltme",
    "source": "Noktalama Slayt 19",
    "question": "“... derken şehrin öte başından boğuk boğuk sesler gelmeye başladı...” cümlesinde üç nokta hangi görevle kullanılmıştır?",
    "options": [
      "Kaba sayılan sözlerin gizlenmesi",
      "Alıntıda atlanan kısımları gösterme",
      "Sözün okuyucu hayaline bırakılması",
      "Karşılıklı konuşmada eksik cevap",
      "Seslenmelerde anlamın pekiştirilmesi"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 19: Alıntılarda başta, ortada ve sonda alınmayan kelime veya bölümlerin yerine üç nokta konur."
  },
  {
    "id": "n34",
    "scope": "final",
    "category": "noktalama",
    "topic": "Üç Nokta — Nokta Sayısı Uyarısı",
    "source": "Noktalama Slayt 21",
    "question": "Üç noktanın kullanımıyla ilgili aşağıdaki yargılardan hangisi yanlıştır?",
    "options": [
      "Seslenmelerde anlatımı pekiştirmek için konur.",
      "Anlatımca bitmemiş cümle sonuna konur.",
      "Üç nokta yerine iki veya dört nokta konabilir.",
      "Eksik bırakılan diyalog cevabında kullanılır.",
      "Ünlem sonrası iki nokta yeterlidir."
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 21 UYARI: Üç nokta yerine iki veya daha çok nokta kullanılmaz (yalnız ünlem ve soru işaretinden sonra iki nokta konulur)."
  },
  {
    "id": "n35",
    "scope": "final",
    "category": "noktalama",
    "topic": "Soru İşareti — mı/mi Zarf Tümleci Uyarısı",
    "source": "Noktalama Slayt 23",
    "question": "Aşağıdaki cümlelerden hangisinin sonuna soru işareti (?) KONMAZ?",
    "options": [
      "Ne zaman tükenecek bu yollar, arabacı",
      "Yeni yazıyı tatbik için ne düşündünüz",
      "Gümrükteki memur sordu: — Adınız",
      "Çok yakından mı bu sesler, uzaklardan mı",
      "Akşam oldu mu sürüler eve döner"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 23 UYARI: mı / mi ekini alan yan cümle temel cümlenin zarf tümleci olduğunda (Akşam oldu mu sürüler döner.) cümlenin sonuna soru işareti konmaz; nokta konur."
  },
  {
    "id": "n36",
    "scope": "final",
    "category": "noktalama",
    "topic": "Soru İşareti — Sıralı Soru Cümlesi",
    "source": "Noktalama Slayt 23",
    "question": "“Üsküdar’dan mı( ) Hisar’dan mı( ) Kavaklardan mı( )” dizelerinde parantezlere sırasıyla ne gelir?",
    "options": [
      "( ? ) ( , ) ( ? )",
      "( , ) ( ; ) ( . )",
      "( ; ) ( ; ) ( ? )",
      "( ? ) ( ? ) ( ? )",
      "( , ) ( , ) ( ? )"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 23 UYARI: Soru ifadesi taşıyan sıralı ve bağlı cümlelerde soru işareti en sona konur."
  },
  {
    "id": "n37",
    "scope": "final",
    "category": "noktalama",
    "topic": "Soru İşareti — Şüphe / Kesin Olmayan Bilgi",
    "source": "Noktalama Slayt 22",
    "question": "“1496 (?) yılında doğan Fuzuli…” ve “Ankara’dan Antalya’ya arabayla üç saatte (?) gitmiş.” cümlelerinde (?) ne bildirir?",
    "options": [
      "Alay ve küçümseme anlamını",
      "Kesin olmayan şüpheli bilgiyi",
      "Konuşmacının duraksama anını",
      "Seslenme ve duygu yoğunluğunu",
      "Eksik bırakılan alıntı metnini"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 22 ve 35: Bilinmeyen, kesin olmayan veya şüpheyle karşılanan yer, tarih vb. durumlarda yay ayraç içinde soru işareti kullanılır."
  },
  {
    "id": "n38",
    "scope": "final",
    "category": "noktalama",
    "topic": "Soru İşareti — Soru Eksiz Cümle",
    "source": "Noktalama Slayt 22",
    "question": "“Gümrükteki memur başını kaldırdı: — Adınız?” örneğinde soru işareti hangi kural gereği konmuştur?",
    "options": [
      "Soru sözü içeren cümle sonuna",
      "Kesin olmayan bilgiyi işaretlemeye",
      "Eksiz/sözsüz soru cümlesi sonuna",
      "Soru eki içeren cümle sonuna",
      "Sıralı bağlı soru cümlesi sonuna"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 22: Soru bildiren ancak soru eki veya soru sözü içermeyen cümle veya sözlerin sonuna soru işareti konur."
  },
  {
    "id": "n39",
    "scope": "final",
    "category": "noktalama",
    "topic": "Ünlem — Seslenme ve Hitap",
    "source": "Noktalama Slayt 24",
    "question": "“Dur, yolcu( ) Bilmeden gelip bastığın / Bu toprak bir devrin battığı yerdir.” dizesinde ayraç içine ne konur?",
    "options": [
      "Nokta (.)",
      "İki nokta (:)",
      "Virgül (,)",
      "Soru işareti (?)",
      "Ünlem (!)"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 24: Seslenme, hitap ve uyarı sözlerinden sonra ünlem işareti konur ('Ordular!', 'Ey Türk gençliği!', 'Dur, yolcu!')."
  },
  {
    "id": "n40",
    "scope": "final",
    "category": "noktalama",
    "topic": "Ünlem — Alay ve Kinaye",
    "source": "Noktalama Slayt 35",
    "question": "“Adam, akıllı ( ) olduğunu söylüyor.” cümlesinde alay, kinaye veya küçümseme bildirmek için ayraç içine ne gelir?",
    "options": [
      "*",
      "?",
      "...",
      "!",
      "–"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 35: Bir söze alay, kinaye veya küçümseme anlamı kazandırmak için yay ayraç içinde ünlem (!) kullanılır."
  },
  {
    "id": "n41",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kısa Çizgi — Ara Söz (Bitişik)",
    "source": "Noktalama Slayt 25",
    "question": "Kısa çizgi ara söz ve ara cümleleri ayırırken nasıl yazılır?",
    "options": [
      "Sadece cümle başında kullanılır",
      "Sadece ara sözün sonuna konur",
      "Başında boşluksuz, sonunda boşluklu",
      "Ara söze bitişik, dışından boşluklu",
      "Ara sözün iki yanında ayrı yazılır"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 25: Cümle içinde ara söz veya ara cümlelerin başına ve sonuna konan kısa çizgi ara söze bitişik yazılır: 'Küçük bir sürü -dört inekle birkaç koyun- köye giren...'"
  },
  {
    "id": "n42",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kısa Çizgi — Ek Gösterimi",
    "source": "Noktalama Slayt 26",
    "question": "Kısa çizginin ekleri gösterirken kullanımında aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Eklerin tamamında yalnızca sonuna konur.",
      "İsim yapma eklerinin başına ve sonuna konur.",
      "Fiil yapım ekinin başına ve sonuna konur.",
      "İsim köklerinin sonuna da mutlaka konur.",
      "Fiil kök ve gövdelerinin başına konur."
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 26: İsim yapma eklerinin yalnızca başına (-ak, -den, -ış, -lık), fiil yapma eklerinin ise hem başına hem sonuna (-ımsa-, -la-, -tır-) kısa çizgi konur."
  },
  {
    "id": "n43",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kısa Çizgi — Sayı Adı Yineleme Yasağı",
    "source": "Noktalama Slayt 27",
    "question": "Aşağıdaki ifadelerin hangisinde kısa çizgi YANLIŞ kullanılmıştır?",
    "options": [
      "Aydın-İzmir yolu çalışması",
      "09.30-10.30 saatleri arası",
      "Türk-Alman ilişkileri",
      "On-on beş yıl kadar bekledik",
      "1914-1918 Birinci Dünya Savaşı"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 27 UYARI: Cümle içinde sayı adlarının yinelenmesinde araya kısa çizgi konmaz: 'On on beş yıl. Üç beş kişi geldi.'"
  },
  {
    "id": "n44",
    "scope": "final",
    "category": "noktalama",
    "topic": "Uzun Çizgi — Konuşma Çizgisi",
    "source": "Noktalama Slayt 27",
    "question": "Oyunlarda (tiyatro metinlerinde) konuşanın adından sonra uzun çizgi (—) nasıl kullanılır?",
    "options": [
      "Tiyatro metinlerinde kullanımı yasaktır.",
      "Yalnız sahne yönlendirmelerinde kullanılır.",
      "İki nokta ile birlikte yazılması zorunludur.",
      "Kişi adının solunda yer alır.",
      "Konuşanın adından sonra da konabilir."
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 27: Uzun çizgi (konuşma çizgisi) satır başındaki konuşmalarda kullanılır; oyunlarda konuşanın adından sonra da konabilir ('Sıtkı Bey — Kaleyi kurtarmak için...')."
  },
  {
    "id": "n45",
    "scope": "final",
    "category": "noktalama",
    "topic": "Eğik Çizgi — Birimler ve Dizeler",
    "source": "Noktalama Slayt 28–29",
    "question": "Eğik çizgi ( / ) ile ilgili aşağıdaki bilgilerden hangisi YANLIŞTIR?",
    "options": [
      "Adreste daire/apartman numarası arasına konur.",
      "Tarihlerde gün, ay, yıl arasına konabilir.",
      "Birim orantılarında iki yana boşluk bırakılır.",
      "Eklerin farklı biçimlerini ayırmakta kullanılır.",
      "Yan yana yazılan dizelerin arasına konur."
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 29: Fizik, matematik vb. alanlarda birimler arası orantıları gösterirken eğik çizgi araya boşluk konulmadan kullanılır: g/sn (gram/saniye)."
  },
  {
    "id": "n46",
    "scope": "final",
    "category": "noktalama",
    "topic": "Ters Eğik Çizgi — Bilişim Dizini",
    "source": "Noktalama Slayt 29",
    "question": "“C:( )Belgelerim( )Türk İşaret Dili( )Kitapçık.indd” örneğinde ayraçlara hangi işaret konur?",
    "options": [
      "İki nokta ( : )",
      "Eğik çizgi ( / )",
      "Ters eğik (\\)",
      "Kısa çizgi ( – )",
      "Noktalı virgül ( ; )"
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 29: Bilişim uygulamalarında art arda gelen dizinleri birbirinden ayırt etmek için ters eğik çizgi ( \\ ) kullanılır."
  },
  {
    "id": "n47",
    "scope": "final",
    "category": "noktalama",
    "topic": "Tırnak — Alıntı İçi Noktalama",
    "source": "Noktalama Slayt 30",
    "question": "““İzmir üzerine dünyada bir şehir daha yoktur!” diyorlar.” cümlesinden çıkarılacak doğru kural hangisidir?",
    "options": [
      "Alıntı sonundaki işaret tırnak içinde kalır.",
      "Alıntı sonunda her zaman nokta konur.",
      "Tırnak kapandıktan sonra virgül zorunludur.",
      "Alıntı sonundaki işaret tırnak dışında kalır.",
      "Tırnak içindeki cümlede ünlem kullanılamaz."
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 30 UYARI: Tırnak içindeki alıntının sonunda bulunan işaret (nokta, soru işareti, ünlem işareti vb.) tırnak içinde kalır."
  },
  {
    "id": "n48",
    "scope": "final",
    "category": "noktalama",
    "topic": "Tırnak — Ek Gelirken Kesme Yasağı",
    "source": "Noktalama Slayt 32",
    "question": "Aşağıdaki yazımlardan hangisi TDK ve ders slaytlarına göre DOĞRUDUR?",
    "options": [
      "Elif Şafak’ın ‘Bit Palas’ını’ okudunuz mu?",
      "Elif Şafak’ın “Bit Palas”ını okudunuz mu?",
      "Elif Şafak’ın “Bit Palas”’ını okudunuz mu?",
      "Elif Şafak’ın “Bit Palas’ını” okudunuz mu?",
      "Elif Şafak’ın “Bit Palas”-ını okudunuz mu?"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 32 UYARI: Tırnak içine alınan sözlerden sonra gelen ekleri ayırmak için ayrıca kesme işareti kullanılmaz."
  },
  {
    "id": "n49",
    "scope": "final",
    "category": "noktalama",
    "topic": "Tek Tırnak İşareti",
    "source": "Noktalama Slayt 32",
    "question": "“Edebiyat öğretmeni “Şiirler içinde ( )Han Duvarları( ) gibisi var mı?” dedi.” cümlesinde ayraçlara ne gelir?",
    "options": [
      "Kısa çizgi ( - )",
      "Tek tırnak (‘ ’)",
      "Çift tırnak (“ ”)",
      "Köşeli ayraç [ ]",
      "Yay ayraç ( )"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 32: Tırnak içinde verilen cümlede yeniden tırnağa alınması gereken sözü belirtmek için tek tırnak (‘ ’) kullanılır."
  },
  {
    "id": "n50",
    "scope": "final",
    "category": "noktalama",
    "topic": "Denden İşareti",
    "source": "Noktalama Slayt 33",
    "question": "Bir çizelgede alt alta gelen aynı sözlerin, söz gruplarının ve sayıların tekrar yazılmasını önlemek için hangi işaret kullanılır?",
    "options": [
      "Eğik çizgi (/)",
      "Kesme işareti (’)",
      "Kısa çizgi (–)",
      "Denden (“)",
      "Tek tırnak (‘)"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 33: 'a. Etken fiil / b. Edilgen “ / c. Dönüşlü “' örneğindeki gibi tekrar yazımı önlemek için denden işareti (“) kullanılır."
  },
  {
    "id": "n51",
    "scope": "final",
    "category": "noktalama",
    "topic": "Yay Ayraç — Ekin Yeri",
    "source": "Noktalama Slayt 34",
    "question": "Özel veya cins isme ait ekin yay ayraçla birlikte doğru yazımı hangisidir?",
    "options": [
      "Yunus Emre (1240?-1320)’nin",
      "İmek fiili (ek fiil)nin geniş zamanı",
      "İmek fiili (ek fiil)’nin geniş zamanı",
      "Yunus Emre’nin (1240?-1320)…",
      "Yunus Emre (1240?-1320)nin"
    ],
    "answer": "D",
    "explanation": "Noktalama Slayt 34: Özel veya cins isme ait ek, ayraçtan önce yazılır: 'Yunus Emre’nin (1240?-1320)…', 'İmek fiilinin (ek fiil) geniş zamanı...'"
  },
  {
    "id": "n52",
    "scope": "final",
    "category": "noktalama",
    "topic": "Köşeli Ayraç — İki Temel Görev",
    "source": "Noktalama Slayt 36",
    "question": "“Halikarnas Balıkçısı [Cevat Şakir Kabaağaçlı (1886-1973)] en güzel eserlerini Bodrum’da yazmıştır.” cümlesinde köşeli ayraç neden kullanılmıştır?",
    "options": [
      "Ayraç içinde ayraç kullanılması gerektiği için",
      "Konuşmacının sahne hareketini göstermek için",
      "Tırnak içi alıntıyı ikiye bölmek için",
      "Özel olarak vurgulanan eseri belirtmek için",
      "Kesin olmayan tarihi şüpheli göstermek için"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 36: Ayraç içinde ayraç kullanılması gereken durumlarda yay ayraçtan önce köşeli ayraç kullanılır. Ayrıca çeviri ve alıntılarda çalışmayı yapanın eklediği sözler için de kullanılır (fark[ın])."
  },
  {
    "id": "n53",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — Kurum ve Kuruluş Yasağı",
    "source": "Noktalama Slayt 39",
    "question": "Aşağıdaki ifadelerin hangisinde kesme işaretinin kullanımı DOĞRUDUR?",
    "options": [
      "Avrupa Birliği’ne üye ülkeler toplandı.",
      "Türk Dil Kurumu’ndan yeni açıklama geldi.",
      "Bakanlar Kurulu’nun kararı yayımlandı.",
      "Türkiye Büyük Millet Meclisi’ne sunuldu.",
      "Mavi Köşe Bakkaliyesi’nden alışveriş yaptı."
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 38–39 UYARI: Kurum, kuruluş, kurul, birleşim, oturum ve iş yeri adlarına gelen ekler kesmeyle ayrılmaz. 'Avrupa Birliği’ne' ise slayt 38'de özellikle belirtilen kesmeli istisnadır."
  },
  {
    "id": "n54",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — Yapım ve Çokluk Eki Yasağı",
    "source": "Noktalama Slayt 39",
    "question": "Aşağıdaki sözcüklerden hangisinde kesme işareti YANLIŞ kullanılmıştır?",
    "options": [
      "Atatürkçülüğün",
      "Hisar’dan",
      "Osmanlı Devleti’ndeki",
      "Resmî Gazete’de",
      "Türkçe’nin"
    ],
    "answer": "E",
    "explanation": "Noktalama Slayt 39 UYARI: Özel adlara getirilen yapım ekleri, çokluk eki ve bunlardan sonra gelen diğer ekler kesmeyle ayrılmaz: 'Türkçenin', 'Türklüğün', 'Ahmetler', 'Atatürkçülüğün'."
  },
  {
    "id": "n55",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — 3. Teklik İyelik Uyarısı",
    "source": "Noktalama Slayt 38",
    "question": "Sonunda 3. teklik kişi iyelik eki olan özel ada başka bir iyelik eki getirildiğinde doğru yazım hangisidir?",
    "options": [
      "Kuşadamızdaki liman",
      "Amik Ovamız’ın zengin bitki örtüsü",
      "Boğaz Köprü’müzün güzelliği",
      "Boğaz Köprüsü’müzün eşsiz güzelliği",
      "Kuşada’mızdaki liman"
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 38 UYARI: Sonunda 3. teklik kişi iyelik eki olan özel ada bu ek dışında başka bir iyelik eki getirildiğinde kesme işareti konmaz: 'Boğaz Köprümüzün', 'Amik Ovamızın', 'Kuşadamızdaki'."
  },
  {
    "id": "n56",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — p, ç, t, k Özel Ad Uyarısı",
    "source": "Noktalama Slayt 40",
    "question": "Sonunda p, ç, t, k ünsüzleri bulunan özel adlara ünlüyle başlayan ek geldiğinde doğru yazım hangisidir?",
    "options": [
      "Zonguldag’ı, Sinop’u, Tokad’ı",
      "Zonguldak’ı, Sinop’u, Tokat’ı",
      "Ahmeti, Halidi, Şahabı",
      "Bosna-Herseğ’i, Kerküğ’ü",
      "Zonguldağ’ı, Sinob’u, Tokad’ı"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 40 UYARI: Sonunda p, ç, t, k bulunan özel adlar yazıda sert biçimde ve kesmeli yazılır (Ahmet’i, Sinop’u, Tokat’ı, Zonguldak’ı); ancak söyleyişte son ses yumuşatılarak okunur."
  },
  {
    "id": "n57",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — Kısaltma ve Sayılar",
    "source": "Noktalama Slayt 40–41",
    "question": "Aşağıdaki kısaltma ve sayı yazımlarından hangisi slaytlara göre DOĞRUDUR?",
    "options": [
      "TDK’nin kılavuzu yayımlandı.",
      "TDK’nın yeni sözlüğü çıktı.",
      "1985’de önemli bir yasa çıktı.",
      "Toplantı 8.’inci maddede durdu.",
      "Katılımcılar 2.’nci katta toplandı."
    ],
    "answer": "A",
    "explanation": "Noktalama Slayt 40–41: Kısaltmalarda son harfin okunuşuna göre ek gelir (TDK’nin — 'ka' değil 'ke' okunur). Sıra sayısında hem nokta hem -inci eki birlikte kullanılmaz (8’inci veya 8.). 1985’te (sertleşme)."
  },
  {
    "id": "n58",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — Belirli Tarihli Ay ve Gün Adı",
    "source": "Noktalama Slayt 41",
    "question": "Belirli bir tarih bildiren ay ve gün adlarına gelen eklerin doğru kullanımı hangisidir?",
    "options": [
      "Bu yıl pazartesi’ye sınav konuldu.",
      "Başvurular 17 Aralığa kadar sürecektir.",
      "12 Temmuz 2010 Pazartesi’nin önemi var.",
      "Her yıl kasım’ın ilk haftası toplanırız.",
      "Gelecek aralık’ta yeni dönem başlayacak."
    ],
    "answer": "C",
    "explanation": "Noktalama Slayt 41: Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar ve gelen ekler kesme işaretiyle ayrılır: '17 Aralık’a', '12 Temmuz 2010 Pazartesi’nin'."
  },
  {
    "id": "n59",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — Ölçü/Söyleyiş Düşmesi",
    "source": "Noktalama Slayt 41",
    "question": "“Engel aramızı açtı n’eyleyim” ve “Düştü m’ola sevdiğimin yurduna” dizelerinde kesme işaretinin görevi nedir?",
    "options": [
      "Büyük harfli kısaltmaya gelen eki ayırmak",
      "Ölçü gereği ses düşmesini göstermek",
      "Ek veya harften sonraki eki ayırmak için",
      "Özel ada gelen durum ekini ayırmak için",
      "Cümle içinde tek tırnak görevini üstlenmek"
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 41: Seslerin ölçü ve söyleyiş gereği düştüğünü göstermek için kesme işareti kullanılır (m’ola, n’eyleyim, ne’n)."
  },
  {
    "id": "n60",
    "scope": "final",
    "category": "noktalama",
    "topic": "Kesme — o Zamiri & Başbakanlık",
    "source": "Noktalama Slayt 38–40",
    "question": "Aşağıdaki yargılardan hangisi kesme işaretinin kullanımı açısından YANLIŞTIR?",
    "options": [
      "“Bu Kanun’un 17. maddesi” ifadesinde kesme kullanılır.",
      "Özel ad yerine kullanılan “o” zamiri kesmeyle ayrılır.",
      "“Türk Dil Kurumu Başkanı’na” ifadesinde kesme konur.",
      "“Başbakanlığa, Rektörlüğe” yazımlarında yumuşama olur.",
      "“a’dan z’ye kadar” ifadesinde kesme kullanılır."
    ],
    "answer": "B",
    "explanation": "Noktalama Slayt 40 UYARI: Özel adlar yerine kullanılan 'o' zamiri cümle içinde büyük harfle yazılmaz ve kendisinden sonra gelen ekler kesme işaretiyle ayrılmaz."
  },
  {
    "id": "a01",
    "scope": "final",
    "category": "alfabe",
    "topic": "Yazının Doğuşu ve Damgalar",
    "source": "Alfabeler Slayt 2",
    "question": "Slaytlara göre Türk tarihinde sözün ilk kaydından alfabeye uzanan dönüşüm sırası hangisidir?",
    "options": [
      "Harf → damga → kaya resmi",
      "Kaya resmi → damga → harf",
      "Ruhâni yazı → ticari mühür → resim",
      "Kağıt metin → kaya resmi → damga",
      "Damga → kaya resmi → harf"
    ],
    "answer": "B",
    "explanation": "Alfabeler Slayt 2: Kayalara/duvarlara çizilmiş 'dağ keçisi' gibi kaya resimlerinin boy işareti olan damgalara, damgaların da harflere (Köktürk harfleri) dönüştüğü belirtilmektedir."
  },
  {
    "id": "a02",
    "scope": "final",
    "category": "alfabe",
    "topic": "Damgaların Çift İşlevi",
    "source": "Alfabeler Slayt 3",
    "question": "Türklerde yazının ilk işaretleri olan damgalar hangi iki işlevde kullanılmıştır?",
    "options": [
      "İlahî-sihrî boyut ve mülkiyet-ticari nişan",
      "Yalnız sanat ve müzik notası olarak",
      "Diplomatik şifre ve takvim hesabı olarak",
      "Askerî rütbe ve vergi defteri olarak",
      "Sadece mezar taşı ve fal aracı olarak"
    ],
    "answer": "A",
    "explanation": "Alfabeler Slayt 3: Damgalar hem totemin/koruyucu ruhların resmi olarak ilahî ve sihrî boyutta hem de mülkiyet nişanı olarak ticari ve iktisadi işlevlerde kullanılmıştır."
  },
  {
    "id": "a03",
    "scope": "final",
    "category": "alfabe",
    "topic": "Hiyeroglif ve Runik Anlamları",
    "source": "Alfabeler Slayt 3",
    "question": "“Hiyeroglif” ve Batı’da Köktürk alfabesi için kullanılan “runik” terimlerinin anlamları sırasıyla hangisidir?",
    "options": [
      "Eski yazı — bozkır göçebe alfabesi",
      "Büyü dili — eski kuzey yazıt harfleri",
      "Kutsal yazı — mistik, esrarengiz",
      "Resim yazı — kadim taş yazıt yazımı",
      "Sihirli damga — çözülemeyen eski harf"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 3: Hiyeroglif 'kutsal yazı', runik adı ise 'esrarlı, mistik, esrarengiz' anlamına gelir."
  },
  {
    "id": "a04",
    "scope": "final",
    "category": "alfabe",
    "topic": "Alfabe Değiştirme Sebepleri",
    "source": "Alfabeler Slayt 4",
    "question": "Türklerin tarih boyunca çok sayıda alfabe değiştirmesinin temel nedeni aşağıdakilerden hangisidir?",
    "options": [
      "Eski alfabelerin taş dışında yazılamaması",
      "Türkçenin kendi ses yapısının sürekli değişmesi",
      "Yabancı dillerin dil bilgisini kopyalama isteği",
      "Tamamı dil dışı dinî, siyasi, ekonomik sebepler ve baskı",
      "Türklerin her yüzyılda yeni bir millî alfabe üretmesi"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 4: Türkler geniş coğrafyaya yayıldığı için tamamı dil dışı olan dinî, siyasi, sosyal, ekonomik, kültürel nedenlerle ve baskıyla farklı alfabeler kullanmışlardır."
  },
  {
    "id": "a05",
    "scope": "final",
    "category": "alfabe",
    "topic": "Köktürk Alfabesi — Yazım Yönü",
    "source": "Alfabeler Slayt 5",
    "question": "Köktürk (Orhun / Runik) alfabesinin yazım yönü aşağıdakilerden hangisidir?",
    "options": [
      "Dönerek (bustrofedon) iki yönlü",
      "Yalnız soldan sağa yatay biçimde",
      "Aşağıdan yukarıya, soldan sağa",
      "Yukarıdan aşağıya, sağdan sola",
      "Soldan sağa, yukarıdan aşağıya"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 5: Köktürk alfabesi yukarıdan aşağıya ve sağdan sola yazılır."
  },
  {
    "id": "a06",
    "scope": "final",
    "category": "alfabe",
    "topic": "Köktürk — Çoyr ve Orhun Farkı",
    "source": "Alfabeler Slayt 5",
    "question": "Köktürk harfleriyle yazılmış en eski çözümlenmiş metin ve en gelişmiş eser sırasıyla hangileridir?",
    "options": [
      "Orhun Yazıtları (732) — Çoyr Yazıtı",
      "Altun Yaruk — Tonyukuk Yazıtı (725)",
      "Çoyr (687–692) — Orhun",
      "Bugut Yazıtı (582) — Orhun Yazıtları",
      "Esik Çanağı (MÖ 4. yy) — Irk Bitig"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 5: MÖ 4–5. yy çanağındaki yazı çözümlenemediği için en eski metin 6 satırlık Çoyr Yazıtı (687–692), en gelişmiş ve en eski büyük eser ise Orhun Yazıtları'dır."
  },
  {
    "id": "a07",
    "scope": "final",
    "category": "alfabe",
    "topic": "Köktürk — Kâğıt İstisnası",
    "source": "Alfabeler Slayt 5",
    "question": "Genellikle kaya, para, metal ve savaş aletlerine yazılan Köktürk harfleri hangi eserde kâğıt üzerine fırçayla yazılmıştır?",
    "options": [
      "Altun Yaruk",
      "Irk Bitig",
      "Çoyr Yazıtı",
      "Bugut Yazıtı",
      "Huastuanift"
    ],
    "answer": "B",
    "explanation": "Alfabeler Slayt 5: Köktürk yazısı sadece 'Irk Bitig' adlı fal kitabında kâğıt üzerine fırçayla yazılmıştır."
  },
  {
    "id": "a08",
    "scope": "final",
    "category": "alfabe",
    "topic": "Mani Alfabesi — İlk Dinî Alfabe",
    "source": "Alfabeler Slayt 6",
    "question": "Türkler tarafından bir inanç sisteminin etkisiyle kullanılmış İLK alfabe hangisidir?",
    "options": [
      "Mani alfabesi",
      "Arap alfabesi",
      "Uygur alfabesi",
      "Brahmi alfabesi",
      "Süryani alfabesi"
    ],
    "answer": "A",
    "explanation": "Alfabeler Slayt 6: İranlı düşünür Mani’nin 3. yy'da kurduğu Manihaizm’i Bögü Kağan döneminde kabul eden Uygurlar, 8–9. yy'da Mani alfabesini kullanmıştır. İnanç etkisiyle kullanılan ilk alfabedir."
  },
  {
    "id": "a09",
    "scope": "final",
    "category": "alfabe",
    "topic": "Mani Alfabesi — Hükümdar ve Yön",
    "source": "Alfabeler Slayt 6",
    "question": "Mani alfabesi hangi hükümdar döneminde kabul edilmiş ve hangi yönde yazılmıştır?",
    "options": [
      "Kül Tigin — soldan sağa",
      "Satuk Buğra Han — sağdan sola",
      "Bögü Kağan — sağdan sola",
      "Kutluk Kağan — yukarıdan aşağıya",
      "Bilge Kağan — soldan sağa"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 6: Uygur Türkleri Manihaizm’i Bögü Kağan döneminde kabul etmiştir; Mani alfabesi sağdan sola yazılır."
  },
  {
    "id": "a10",
    "scope": "final",
    "category": "alfabe",
    "topic": "Soğut Alfabesi",
    "source": "Alfabeler Slayt 6",
    "question": "IV–X. yüzyıllar arasında Orta Asya’da ticari ve dinî üstünlük sayesinde ortak iletişim dili hâline gelip Uygurların sınırlı ölçüde kullandığı alfabe hangisidir?",
    "options": [
      "Grek alfabesi",
      "İbrani alfabesi",
      "Tibet alfabesi",
      "Soğut alfabesi",
      "Brahmi alfabesi"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 6: Soğutların ticari ve dinî üstünlüğü nedeniyle Uygurlar 8–11. yy arasında Soğut alfabesini çok sınırlı ölçüde kullanmıştır."
  },
  {
    "id": "a11",
    "scope": "final",
    "category": "alfabe",
    "topic": "Uygur Alfabesi — Türk Alfabesi Adı",
    "source": "Alfabeler Slayt 7",
    "question": "Kaşgarlı Mahmud tarafından “Türk alfabesi” olarak adlandırılan ve Türklerin ikinci millî alfabesi sayılan yazı sistemi hangisidir?",
    "options": [
      "Arap",
      "Mani",
      "Soğut",
      "Köktürk",
      "Uygur"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 7: 8–17. yy arasında Doğu Türkistan’dan İstanbul’daki Osmanlı sarayına kadar kullanılan Uygur alfabesi, Kaşgarlı Mahmud tarafından 'Türk alfabesi' diye adlandırılmıştır."
  },
  {
    "id": "a12",
    "scope": "final",
    "category": "alfabe",
    "topic": "Uygur Alfabesi — Yayılım Süresi",
    "source": "Alfabeler Slayt 7",
    "question": "Uygur alfabesinin Türkçe için çok yeterli olmamasına rağmen 8–17. yüzyıllar arasında geniş alanda kullanılmasının temel sebebi nedir?",
    "options": [
      "Yalnızca İslami dönem eserlerinde kullanılması",
      "Orta Çağ Avrupa’sında ticaret dili olması",
      "Büyük kültür birikimi taşıması",
      "Türkçedeki ünlü sesleri eksiksiz göstermesi",
      "Sert ve zorunlu devlet politikası olması"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 7: Budist, Manici, Hristiyan metinleri, hukuk belgeleri, astronomi, tıp ve halk edebiyatı dâhil büyük bir kültür birikiminin taşıyıcısı olduğu için uzun süre yaşamıştır."
  },
  {
    "id": "a13",
    "scope": "final",
    "category": "alfabe",
    "topic": "Brahmi Alfabesi",
    "source": "Alfabeler Slayt 8",
    "question": "Kast sistemine dayalı Brahmanizm’i benimseyen Uygur Türklerinin çok az kullandığı, soldan sağa yazılan hece alfabesi hangisidir?",
    "options": [
      "Brahmi",
      "İbrani",
      "Soğut",
      "Mani",
      "Süryani"
    ],
    "answer": "A",
    "explanation": "Alfabeler Slayt 8: Brahmi alfabesi, Brahmanizm’i kabul eden Uygur Türkleri tarafından çok az kullanılan ve soldan sağa yazılan bir hece alfabesidir."
  },
  {
    "id": "a14",
    "scope": "final",
    "category": "alfabe",
    "topic": "Tibet Alfabesi",
    "source": "Alfabeler Slayt 8",
    "question": "Uygur Türklerinin Tibetli Budist misyonerlerden öğrenerek sınırlı sayıda belgede kullandığı hece alfabesi hangisidir?",
    "options": [
      "Grek",
      "Süryani",
      "Tibet",
      "Soğut",
      "Brahmi"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 8: Tibet alfabesi, soldan sağa yazılan bir hece alfabesi olup Budist misyonerlerden öğrenilmiştir."
  },
  {
    "id": "a15",
    "scope": "final",
    "category": "alfabe",
    "topic": "Süryani Alfabesi",
    "source": "Alfabeler Slayt 8",
    "question": "Âramî kolunun doğu bölümünü oluşturan Hristiyan topluluktan alınarak Hristiyan Uygurlar tarafından kullanılan, sağdan sola yazılan alfabe hangisidir?",
    "options": [
      "İbrani",
      "Brahmi",
      "Süryani",
      "Ermeni",
      "Grek"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 8: Süryani alfabesi (sağdan sola) Hristiyan Uygur Türkleri tarafından Uygur Türkçesinin yazımında kullanılmıştır."
  },
  {
    "id": "a16",
    "scope": "final",
    "category": "alfabe",
    "topic": "İbrani (Asurî) Alfabesi",
    "source": "Alfabeler Slayt 8",
    "question": "İbrani (Asurî) alfabesi hangi Türk topluluğu tarafından ve hangi amaçla kullanılmıştır?",
    "options": [
      "Budist Uygurlar — fal kitaplarında",
      "Bizans’taki Peçenekler — resmî yazışmalarda",
      "Musevî Karay ve Hazar Türkleri — dinî eserlerde",
      "Altın Ordu Kıpçakları — ticaret senetlerinde",
      "Osmanlı Ermenileri — roman yazımında"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 8: Museviliğin Karay mezhebine mensup Hazar Türkleri ile Litvanya, Polonya ve Kırım'daki Karay Türkleri tarafından 16–18. yy'da dinî eserlerde kullanılmıştır."
  },
  {
    "id": "a17",
    "scope": "final",
    "category": "alfabe",
    "topic": "Grek Alfabesi",
    "source": "Alfabeler Slayt 9",
    "question": "Orta Avrupa’daki hangi Türk topluluklarının bazı grupları Bizans sınırlarında Hristiyanlaşarak Grek alfabesini kullanmıştır?",
    "options": [
      "Hazar, Tatar, Başkurt ve Yakut",
      "Karahanlı, Gazneli ve Selçuklu",
      "Uygur, Soğut, Tibet ve Salar",
      "Kazak, Kırgız, Özbek ve Tuva",
      "Hun, Avar, Peçenek, Uz ve Kuman"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 9: Bizans tarafından esir alınıp sınır boylarına ücretli asker olarak yerleştirilen Hun, Avar, Peçenek, Uz ve Kuman grupları Grek alfabesini (soldan sağa) kullanmıştır."
  },
  {
    "id": "a18",
    "scope": "final",
    "category": "alfabe",
    "topic": "Ermeni Alfabesi — Kritik Ayrım",
    "source": "Alfabeler Slayt 9",
    "question": "“Türkler tarafından kullanılmayan ancak Türkçenin yazımı için kullanılan” alfabe aşağıdakilerden hangisidir?",
    "options": [
      "Ermeni alfabesi",
      "Grek alfabesi",
      "Süryani alfabesi",
      "İbrani alfabesi",
      "Brahmi alfabesi"
    ],
    "answer": "A",
    "explanation": "Alfabeler Slayt 9: Ukrayna, Polonya Ermenileri ile Osmanlı ve Türk tebaası Ermeniler Türkçe pek çok eser bırakmıştır; bu alfabe Türkler tarafından kullanılmamış, fakat Türkçenin yazımında kullanılmıştır."
  },
  {
    "id": "a19",
    "scope": "final",
    "category": "alfabe",
    "topic": "Arap Alfabesi — Genel Özellik",
    "source": "Alfabeler Slayt 10",
    "question": "Tarih boyunca Türkçenin yazımı için en uzun süre ve en yaygın olarak kullanılan alfabe hangisidir?",
    "options": [
      "Uygur",
      "Kiril",
      "Latin",
      "Arap",
      "Köktürk"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 10: Arap alfabesi (sağdan sola), 10. yy’dan 20. yy ortalarına kadar Türkçenin yazımında en uzun süre ve en yaygın kullanılan alfabedir."
  },
  {
    "id": "a20",
    "scope": "final",
    "category": "alfabe",
    "topic": "Arap Alfabesi — Günümüzde Kullanım",
    "source": "Alfabeler Slayt 10",
    "question": "Günümüzde Arap alfabesini hâlâ kullanan Türk toplulukları arasında aşağıdakilerden hangisi yer alır?",
    "options": [
      "Türkiye ve Kuzey Kıbrıs Türk Cumhuriyetleri",
      "Tuva, Hakas ve Yakutistan (Saha) Türkleri",
      "Polonya, Kırım ve Litvanya Karay Türkleri",
      "Azerbaycan Cumhuriyeti ve Gagavuz Türkleri",
      "İran, Irak ve Doğu Türkistan Türkleri"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 10: Arap alfabesi bugün de İran ve Irak’ta yaşayan Azeriler ve Türkmenler ile Doğu Türkistan’daki Uygurlar ve Kazaklarca kullanılmaktadır."
  },
  {
    "id": "a21",
    "scope": "final",
    "category": "alfabe",
    "topic": "Arap Alfabesi — Hurûfilik",
    "source": "Alfabeler Slayt 10",
    "question": "Arap alfabesinin Kur’an-ı Kerim alfabesi olması sebebiyle kutsal sayılması hangi mezhebin ortaya çıkmasına yol açmıştır?",
    "options": [
      "Karaylık",
      "Brahmanizm",
      "Yesevilik",
      "Manihaizm",
      "Hurûfilik"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 10: Bu kutsallık algısı 'Hurûfilik' adı verilen mezhebin doğmasına neden olmuştur."
  },
  {
    "id": "a22",
    "scope": "final",
    "category": "alfabe",
    "topic": "Arap Alfabesi — Teknik Yetersizlik",
    "source": "Alfabeler Slayt 10–11",
    "question": "Arap alfabesinin Türkçe için kullanışlı olmamasının en temel yapısal sebebi nedir?",
    "options": [
      "Hece sayısının 60’ı aşması",
      "Türkçedeki ünsüzleri hiç karşılamaması",
      "Sadece yukarıdan aşağıya yazılabilmesi",
      "Sanat değeri taşımayan kaba bir yazı olması",
      "Ünsüz sistemine dayanıp ünlüleri karşılamaması"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 10–11: Hat sanatı Türklerce zirveye çıkarılmışsa da Arap alfabesi ünsüz sistemine dayandığından Türkçedeki 8 ünlüyü karşılayacak harflerden yoksundur."
  },
  {
    "id": "a23",
    "scope": "final",
    "category": "alfabe",
    "topic": "Arap Alfabesi — İlk Reform Çalışmaları",
    "source": "Alfabeler Slayt 11",
    "question": "Türk tarihinde Arap alfabesiyle ilgili ilk önemli reform tartışmaları ve çalışmaları hangi dönemde başlamıştır?",
    "options": [
      "Milli Edebiyat",
      "Karahanlı Dönemi",
      "Cumhuriyet Dönemi",
      "Tanzimat Dönemi",
      "Lale Devri"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 11: Arap alfabesiyle ilgili ilk önemli reform çalışmaları Osmanlı’da Tanzimat Dönemi’nde başlamış ve Cumhuriyet’e kadar sürmüştür."
  },
  {
    "id": "a24",
    "scope": "final",
    "category": "alfabe",
    "topic": "Kiril Alfabesi — Oluşturucuları",
    "source": "Alfabeler Slayt 12",
    "question": "Kiril alfabesi IX. yüzyılda hangi alfabeden yararlanılarak kimler tarafından oluşturulmuştur?",
    "options": [
      "Latin alfabesinden — Bizanslı din adamları",
      "Köktürk alfabesinden — Rus misyoner heyeti",
      "Soğut alfabesinden — Rus Nikolay İlminsky",
      "Grek — Aziz Cyrill ve Methodius",
      "Âramî alfabesinden — Doğu Süryani keşişleri"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 12: Kiril alfabesi Hristiyan Aziz Cyrill ve kardeşi Methodius tarafından Grek alfabesinden yararlanılarak 9. yüzyılda oluşturulmuştur."
  },
  {
    "id": "a25",
    "scope": "final",
    "category": "alfabe",
    "topic": "Kiril Alfabesi — İkinci En Yaygın",
    "source": "Alfabeler Slayt 12",
    "question": "Türklerin tarih boyunca Arap alfabesinden sonra en geniş ölçüde kullandığı alfabe hangisidir?",
    "options": [
      "Uygur",
      "Latin",
      "Grek",
      "Kiril",
      "Köktürk"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 12: Kiril alfabesi Arap alfabesinden sonra en geniş ölçüde kullanılan alfabedir ve soldan sağa yazılır."
  },
  {
    "id": "a26",
    "scope": "final",
    "category": "alfabe",
    "topic": "Kiril Alfabesi — Zorla Kabul Ettirilen",
    "source": "Alfabeler Slayt 12–13",
    "question": "Slaytlarda “Türklere zorla kabul ettirilmiş tek alfabe” olarak nitelendirilen alfabe hangisidir?",
    "options": [
      "Grek alfabesi",
      "Latin alfabesi",
      "Kiril alfabesi",
      "Arap alfabesi",
      "Mani alfabesi"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 12–13: Kiril alfabesi, Sovyetler Birliği’ndeki Türk topluluklarına 1938 kararıyla zorla kabul ettirilmiş tek alfabedir."
  },
  {
    "id": "a27",
    "scope": "final",
    "category": "alfabe",
    "topic": "Kiril — Nikolay İlminsky ve 21 Yazı Dili",
    "source": "Alfabeler Slayt 13",
    "question": "Bolşevik İhtilali sonrası Kirilleştirme ve asimilasyon politikasını yürütüp 21 farklı Türk yazı dilinin oluşmasına yol açan süreçte öne çıkan isim kimdir?",
    "options": [
      "Vilhelm Thomsen",
      "Nikolay İlminsky",
      "Wilhelm Radloff",
      "K. Yadrintsev",
      "Aziz Cyrill"
    ],
    "answer": "B",
    "explanation": "Alfabeler Slayt 13: Nikolay İlminsky tarafından yürütülen Kirilleştirme çalışmaları sonucunda her Türk boyuna ayrı Kiril alfabesi uydurulmuş ve 21 farklı Türk yazı dili ortaya çıkmıştır."
  },
  {
    "id": "a28",
    "scope": "final",
    "category": "alfabe",
    "topic": "Kiril — Geçiş Tarihleri",
    "source": "Alfabeler Slayt 13",
    "question": "1938’deki zorunlu karardan sonra Kiril alfabesine geçiş tarihleriyle ilgili aşağıdaki eşleştirmelerden hangisi doğrudur?",
    "options": [
      "1939: Kazak, Kırgız, Özbek",
      "1957: Tuva — 1943: Gagavuz",
      "1940: Azeri, Tatar, Yakut, Hakas",
      "1928: Tüm SSCB Türkleri",
      "1943: Tuva — 1957: Gagavuz"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 13: 1939’da Azeri, Tatar, Yakut, Hakas; 1940’ta Kazak, Kırgız, Başkurt, Karakalpak, Özbek; 1943’te Tuva; 1957’de Gagavuz Türkleri Kiril alfabesine geçmiştir."
  },
  {
    "id": "a29",
    "scope": "final",
    "category": "alfabe",
    "topic": "Kiril Sonrası Latin’e Geçiş",
    "source": "Alfabeler Slayt 13",
    "question": "1991’de Sovyetler Birliği dağıldıktan sonra Latin alfabesine geçme kararı alanlar arasında hangisi yer almaz?",
    "options": [
      "Türkmenistan",
      "Özbekistan",
      "Tuva Türkleri",
      "Azerbaycan",
      "Kırım ve Tatar Türkleri"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 13: 1991 sonrasında Azerbaycan, Özbekistan, Türkmenistan ile Kırım ve Tatar Türkleri Latin alfabesine geçme kararı almışlardır; Tuva listede yoktur."
  },
  {
    "id": "a30",
    "scope": "final",
    "category": "alfabe",
    "topic": "Latin Alfabesi — Ayırt Edici Özellik",
    "source": "Alfabeler Slayt 14",
    "question": "Türkler tarafından kullanılan alfabeler içinde “dinî bir nedenle veya baskı yoluyla kullanılmayan tek alfabe” hangisidir?",
    "options": [
      "Mani",
      "Arap",
      "Uygur",
      "Köktürk",
      "Latin"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 14: Latin alfabesi, Türkler tarafından dinî bir nedenle veya baskı yoluyla kullanılmayan tek alfabedir (Köktürk ise kendi damgalarından doğmuştur; slaytta Latin için bu vurgu aynen yer alır)."
  },
  {
    "id": "a31",
    "scope": "final",
    "category": "alfabe",
    "topic": "Latin — Yabancıların Kullanımı (14. yy)",
    "source": "Alfabeler Slayt 14",
    "question": "Türkler dışındaki milletlerin (Macarlar, İtalyanlar, Fransızlar vb.) Türkçeyi Latin alfabesiyle yazması hangi yüzyılda başlamıştır?",
    "options": [
      "12. yüzyıl",
      "19. yüzyıl",
      "17. yüzyıl",
      "10. yüzyıl",
      "14. yüzyıl"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 14: Türkçenin Türkler dışındaki milletler tarafından Latin alfabesiyle yazılması 14. yüzyılda başlamıştır; bu eserler dönemin Türkçe seslerini göstermesi bakımından çok önemlidir."
  },
  {
    "id": "a32",
    "scope": "final",
    "category": "alfabe",
    "topic": "Latin — İlk Kullanan Türk Toplulukları",
    "source": "Alfabeler Slayt 15",
    "question": "Eski Sovyetler Birliği’nde Latin alfabesini ilk kullanan iki Türk topluluğu ve yılları hangisinde doğru verilmiştir?",
    "options": [
      "Tatar (1918) — Türkmen (1925)",
      "Yakut (1917) — Azerbaycan (1922)",
      "Kazak (1917) — Özbek (1922)",
      "Azerbaycan (1917) — Kırgız (1922)",
      "Tuva (1922) — Gagavuz (1928)"
    ],
    "answer": "B",
    "explanation": "Alfabeler Slayt 15: Eski SSCB'de Latin alfabesini ilk olarak Yakut Türkleri (1917) ve Azerbaycan Türkleri (1922) kullanmış, 1928–1937 arasında yaygınlaşmıştır."
  },
  {
    "id": "a33",
    "scope": "final",
    "category": "alfabe",
    "topic": "Latin — II. Abdülhamit’in Görüşü",
    "source": "Alfabeler Slayt 15",
    "question": "“Çünkü bizim yazımızın sırlarına alışmak kolay değildir. Latin alfabesini almakla belki halkımızın işini kolaylaştırabiliriz.” sözü kime aittir?",
    "options": [
      "Ömer Seyfettin",
      "III. Selim",
      "II. Abdülhamit",
      "Ziya Gökalp",
      "Şemseddin Sami"
    ],
    "answer": "C",
    "explanation": "Alfabeler Slayt 15: Bu değerlendirme Osmanlı Padişahı II. Abdülhamit’e aittir."
  },
  {
    "id": "a34",
    "scope": "final",
    "category": "alfabe",
    "topic": "Yazım Yönü Karşılaştırması",
    "source": "Alfabeler Slayt 5–14",
    "question": "Aşağıdaki alfabelerden hangileri SOLDAN SAĞA doğru yazılır?",
    "options": [
      "Uygur, İbrani, Tibet, Soğut",
      "Mani, Soğut, Uygur, Arap",
      "Köktürk, Arap, Süryani, İbrani",
      "Brahmi, Grek, Kiril, Latin",
      "Süryani, İbrani, Arap, Mani"
    ],
    "answer": "D",
    "explanation": "Alfabeler Slayt 5–14: Soldan sağa: Brahmi, Tibet, Grek, Ermeni, Kiril, Latin. Sağdan sola: Mani, Soğut, Uygur, Süryani, İbrani, Arap (Köktürk: yukarıdan aşağıya, sağdan sola)."
  },
  {
    "id": "a35",
    "scope": "final",
    "category": "alfabe",
    "topic": "Alfabe — Hece Alfabesi Ayrımı",
    "source": "Alfabeler Slayt 8",
    "question": "Ders slaytlarında “hece alfabesi” olarak tanımlanan iki alfabe aşağıdakilerden hangisidir?",
    "options": [
      "Grek ve Ermeni",
      "Mani ve Soğut",
      "Süryani ve İbrani",
      "Köktürk ve Uygur",
      "Brahmi ve Tibet"
    ],
    "answer": "E",
    "explanation": "Alfabeler Slayt 8: Brahmi ve Tibet alfabeleri Uygur Türklerinin sınırlı ölçüde kullandığı hece alfabeleridir."
  },
  {
    "id": "d01",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hint-Avrupa — Dünyanın En Büyüğü",
    "source": "Dil Aileleri Slayt 3",
    "question": "Hint-Avrupa dil ailesiyle ilgili aşağıdaki sayısal bilgilerden hangisi slaytlara göre doğrudur?",
    "options": [
      "Toplamda yaklaşık 250 dilden oluşmaktadır.",
      "En çok konuşulan 20 dilden 4’ü bu ailedendir.",
      "Yaklaşık 500 milyon konuşuru vardır.",
      "Yalnız Avrupa kıtasında konuşulmaktadır.",
      "En çok konuşulan 20 dilden 12’si bu ailedendir."
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 3: Hint-Avrupa dünyanın en büyük dil ailesidir; 2,5 milyarı aşkın konuşuru vardır ve en çok konuşulan 20 dilden 12’si bu gruptadır."
  },
  {
    "id": "d02",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hint-Avrupa — Germen Kolu",
    "source": "Dil Aileleri Slayt 2, 4",
    "question": "Aşağıdaki dillerden hangisi Hint-Avrupa ailesinin Germen kolunda yer alır?",
    "options": [
      "Portekizce",
      "Lehçe",
      "İspanyolca",
      "Rumence",
      "Felemenkçe"
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 2 ve 4: Germen dilleri Almanca, Felemenkçe, İngilizce ve İskandinav (İsveççe, Norveççe) dilleridir. İspanyolca, Rumence ve Portekizce Roman; Lehçe Slav kolundadır."
  },
  {
    "id": "d03",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hint-Avrupa — Roman (Latin) Kolu",
    "source": "Dil Aileleri Slayt 2, 4",
    "question": "Aşağıdakilerden hangisi Latinceden türetilmiş Roman dillerinden biri DEĞİLDİR?",
    "options": [
      "Rumence",
      "Bulgarca",
      "Portekizce",
      "İtalyanca",
      "Fransızca"
    ],
    "answer": "B",
    "explanation": "Dil Aileleri Slayt 2 ve 4: Bulgarca Roman (Latin) kolunda değil, Slav dilleri kolundadır."
  },
  {
    "id": "d04",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hint-Avrupa — Asya Kolu",
    "source": "Dil Aileleri Slayt 2, 4, 10",
    "question": "Aşağıdaki dillerden hangisi Hint-Avrupa ailesinin Asya (Hint-İran) kolunda yer alır?",
    "options": [
      "Macarca",
      "İbranice",
      "Tibetçe",
      "Farsça",
      "Arapça"
    ],
    "answer": "D",
    "explanation": "Dil Aileleri Slayt 2 ve 10: Sanskritçe, Avestçe, Farsça, Ermenice, Hintçe, Urduca, Peştunca ve Tacikçe Hint-Avrupa’nın Asya kolundadır."
  },
  {
    "id": "d05",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hint-Avrupa — Bağımsız Kollar",
    "source": "Dil Aileleri Slayt 4",
    "question": "Slaytlarda Germen, Roman, Slav ve Hint-İran dışında Hint-Avrupa ailesinin Avrupa koluna dâhil edilen diller hangisinde birlikte verilmiştir?",
    "options": [
      "Fince, Estonca, Macarca, Permce",
      "Yunanca, Arnavutça, Keltçe, Hititçe",
      "Baskça, Tibetçe, Kmerce, Urduca, Çince",
      "İbranice, Akatça, Kuşi dili, Habeşçe",
      "Swahili, Kongoca, Lingalaca, Lubaca"
    ],
    "answer": "B",
    "explanation": "Dil Aileleri Slayt 4: Yunanca, Arnavutça, Keltçe, Litvanca ve Hititçe de Hint-Avrupa ailesinin Avrupa koluna girer."
  },
  {
    "id": "d06",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hint-Avrupa — Şema Hatası Dikkati",
    "source": "Dil Aileleri Slayt 2, 10",
    "question": "Slayt 2'deki şemada Asya kolunda sayılan ve dünyanın eski dilleri arasında yer alan İran kökenli tarihî dil hangisidir?",
    "options": [
      "Avestçe",
      "Eski Mısır",
      "Kenanca",
      "Akatça",
      "Samoyed"
    ],
    "answer": "A",
    "explanation": "Dil Aileleri Slayt 2: Hint-Avrupa Asya kolunda Sanskrit ve bugünkü Hint dilleri, Tarihî Avestçe, Farsça ve Ermenice gösterilmektedir."
  },
  {
    "id": "d07",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hami-Sami — Hami Kolu",
    "source": "Dil Aileleri Slayt 5",
    "question": "Aşağıdaki dillerden hangisi Hami-Sami ailesinin HAMİ alt grubundadır?",
    "options": [
      "Habeşçe",
      "Libya-Berber dili",
      "Akatça",
      "İbranice (Kenanca)",
      "Arapça"
    ],
    "answer": "B",
    "explanation": "Dil Aileleri Slayt 5: Hami grubu Eski Mısır dili, Kuşi dili, Libya-Berber dili ve Çad dilidir. Arapça, İbranice, Habeşçe ve Akatça Sami grubundadır."
  },
  {
    "id": "d08",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Hami-Sami — Yaşayan En Önemli Diller",
    "source": "Dil Aileleri Slayt 5",
    "question": "Yaklaşık 250 dilden oluşan Hami-Sami ailesinin yaşayan en önemli iki dili hangileridir?",
    "options": [
      "Eski Mısır ve Kuşi",
      "Akatça ve Habeşçe",
      "Farsça ve Arapça",
      "Urduca ve İbranice",
      "Arapça ve İbranice"
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 5: Hami-Sami ailesinin yaşayan en önemli iki dili Arapça ve İbranicedir (Kenanca)."
  },
  {
    "id": "d09",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Bantu Dilleri",
    "source": "Dil Aileleri Slayt 6",
    "question": "Orta ve Güney Afrika’daki 400’den fazla kabile dilini kapsayan Bantu dilleri hakkında hangisi doğrudur?",
    "options": [
      "Sadece Avrupa ve Kuzey Afrika’da konuşulur.",
      "Bükümlü dillerin en eski kolu sayılır.",
      "Tamamı aynı kökten gelen tek bir ailedir.",
      "Bantu sözcüğü birçok dilde “insan” anlamındadır.",
      "İbranice ile aynı alt grupta sınıflandırılır."
    ],
    "answer": "D",
    "explanation": "Dil Aileleri Slayt 6: Bantu 400’den fazla dili kapsayan genel bir bölge adıdır; 'bantu' birçok Bantu dilinde 'insan' anlamına gelir. Swahili, Kongoca, Lingalaca bu gruptadır."
  },
  {
    "id": "d10",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Çin-Tibet Dilleri",
    "source": "Dil Aileleri Slayt 7",
    "question": "Aşağıdaki dillerden hangisi yaklaşık 300 Doğu Asya dilinden oluşan Çin-Tibet ailesinde yer almaz?",
    "options": [
      "Vietnamca",
      "Tibetçe",
      "Japonca",
      "Çince",
      "Dzongka"
    ],
    "answer": "C",
    "explanation": "Dil Aileleri Slayt 7–8: Çin-Tibet grubu Çince, Tibetçe, Dzongka, Birmanca, Vietnamca ve Kmerceyi içerir. Japonca Altay kolunda sayılır."
  },
  {
    "id": "d11",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Ural-Altay — Ural Kolu",
    "source": "Dil Aileleri Slayt 8, 10",
    "question": "Aşağıdaki dillerden hangisi Ural-Altay ailesinin URAL koluna girer?",
    "options": [
      "Tunguzca",
      "Mançuca",
      "Moğolca",
      "Korece",
      "Estonca"
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 8 ve 10: Ural kolu Fin-Ugor (Fince, Macarca, Ugorca, Permce, Estonca) ve Samoyed dilleridir."
  },
  {
    "id": "d12",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Ural-Altay — Altay Kolu",
    "source": "Dil Aileleri Slayt 8, 10",
    "question": "Aşağıdaki dil gruplarının hangisinde yalnızca Altay kolundaki diller bir arada verilmiştir?",
    "options": [
      "Türkçe, Korece, Japonca",
      "Türkçe, Macarca, Estonca, Permce",
      "Moğolca, Tibetçe, Mançuca, Kmerce",
      "Japonca, Çince, Korece, Birmanca",
      "Türkçe, Moğolca, Fince, Ugorca"
    ],
    "answer": "A",
    "explanation": "Dil Aileleri Slayt 8 ve 10: Altay kolu Türkçe, Moğolca, Mançu-Tunguz, Japonca ve Korecedir."
  },
  {
    "id": "d13",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Ural-Altay — Tartışma Durumu",
    "source": "Dil Aileleri Slayt 7",
    "question": "Slaytlarda Ural ve Altay dillerinin akrabalığı hakkında hangi değerlendirme yer alır?",
    "options": [
      "Altay kolunda hiç yapım eki kullanılmaz.",
      "İki kol 15. yüzyıldan sonra ayrılmıştır.",
      "Ural dilleri aslında Hint-Avrupa ailesindendir.",
      "İki kolun sözcük dağarcığı bugün neredeyse aynıdır.",
      "Tartışmalı olup zamanla bağları çok zayıflamıştır."
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 7: Ural ve Altay akrabalığı öteden beri tartışmalıdır; genel görüşe göre tek kaynaktan çıkmış, ancak zamanla akrabalık bağları çok zayıflamıştır."
  },
  {
    "id": "d14",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Tek Heceli (Ayrımlı) Diller",
    "source": "Dil Aileleri Slayt 11–12",
    "question": "Tek heceli (yalınlayan / ayrımlı) dillerle ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Yapım eki ve çekim eki yoktur.",
      "Kelimeler daima kök durumundadır.",
      "Zengin vurgu ve tonlama sistemi vardır.",
      "Köke sondan ekler getirilerek çekim yapılır.",
      "Aynı sözcük yer değiştirince türü değişir."
    ],
    "answer": "D",
    "explanation": "Dil Aileleri Slayt 11–12: Sondan ekleme eklemeli dillerin özelliğidir. Tek heceli dillerde ek yoktur; anlam söz diziminden ve vurgu/tonlamadan çıkar."
  },
  {
    "id": "d15",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Tek Heceli — Avrupa Örneği",
    "source": "Dil Aileleri Slayt 12",
    "question": "Çince, Tibetçe ve Vietnamca dışında Avrupa’da tek heceli (ayrımlı) diller grubuna giren dil hangisidir?",
    "options": [
      "Baskça",
      "Arnavutça",
      "Macarca",
      "Fince",
      "Litvanca"
    ],
    "answer": "A",
    "explanation": "Dil Aileleri Slayt 12: Çince, Tibetçe, Vietnamca, bazı Himalaya ve Afrika dilleri ile Avrupa’da Bask dili tek heceli gruba girer."
  },
  {
    "id": "d16",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Eklemeli (Bitişken) Diller",
    "source": "Dil Aileleri Slayt 13",
    "question": "“göz-le-m-ci” ve “gel-ecek-ler-miş” örnekleri yapı bakımından dillerin hangi temel özelliğini kanıtlar?",
    "options": [
      "Ünsüz iskeletin iç ekle çekimlendiğini",
      "Çekimde kökün kırılıp tamamen değiştiğini",
      "Kelime başında ön eklerin zorunlu olduğunu",
      "Eklerin hiç bulunmadığını ve tonlamanın yettiğini",
      "Kök değişmeden sondan ek eklendiğini"
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 13: Eklemeli (bitişken) dillerde isim/fiil çekiminde ve kelime türetiminde kök değişmez; Türkçe sondan eklemeli bir dildir."
  },
  {
    "id": "d17",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Eklemeli Diller — Kapsam",
    "source": "Dil Aileleri Slayt 13",
    "question": "Yapı bakımından eklemeli diller arasında aşağıdakilerden hangisi YER ALMAZ?",
    "options": [
      "Moğolca",
      "Macarca",
      "Arapça",
      "Türkçe",
      "Fince"
    ],
    "answer": "C",
    "explanation": "Dil Aileleri Slayt 13–14: Arapça eklemeli değil, köklerin ünsüz iskeletten oluşup kırıldığı bükümlü (çekimli) bir dildir."
  },
  {
    "id": "d18",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Çekimli (Bükümlü) Diller",
    "source": "Dil Aileleri Slayt 14",
    "question": "Ön-ek, iç-ek ve son-ek kavramlarının bulunduğu; türetim ve çekimde kökün değişebildiği dil grubu hangisidir?",
    "options": [
      "Ayrımlı diller",
      "Tek heceli diller",
      "Çekimli (bükümlü) diller",
      "Yalınlayan diller",
      "Sondan eklemeli diller"
    ],
    "answer": "C",
    "explanation": "Dil Aileleri Slayt 14: Bükümlü (çekimli) dillerde ön-ek, iç-ek, son-ek bulunur ve kök çekim sırasında değişip tanınmayacak hâle gelebilir (Hint-Avrupa ve Sami dilleri)."
  },
  {
    "id": "d19",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Sami Kök Sistemi Örneği",
    "source": "Dil Aileleri Slayt 14",
    "question": "Arapçada “k-t-b” kökünden “kitap, kâtip, mektep, mektup, kitabe” sözcüklerinin türetilmesi hangi dil tipinin göstergesidir?",
    "options": [
      "Tek heceli",
      "Sondan eklemeli",
      "Bükümlü (çekimli)",
      "Önden eklemeli",
      "Ayrımlı"
    ],
    "answer": "C",
    "explanation": "Dil Aileleri Slayt 14: Köklerin ünsüzlerden oluşup çekim/türetim sırasında içten değişmesi Sami ve Hint-Avrupa bükümlü dillerinin özelliğidir."
  },
  {
    "id": "d20",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Altay Dilleri — Gramatikal Cinsiyet",
    "source": "Dil Aileleri Slayt 15",
    "question": "Arapçada “memur–memure, kâtip–kâtibe, müdür–müdire” ayrımı varken Altay dillerinde bu durum nasıldır?",
    "options": [
      "Her isimde üç farklı cinsiyet eki vardır.",
      "Yalnızca çoğul isimlerde cinsiyet belirtilir.",
      "Erillik ve dişillik ayrımı bulunmaz.",
      "Sadece fiil çekimlerinde dişillik gösterilir.",
      "Yalnızca sıfatlarda cinsiyet eki bulunur."
    ],
    "answer": "C",
    "explanation": "Dil Aileleri Slayt 15: Altay dillerinde Arapça veya Almanca gibi dillerde görülen erillik-dişillik (gramatikal cinsiyet) ayrımı yoktur."
  },
  {
    "id": "d21",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Altay Dilleri — Sayı Sıfatı Kuralı",
    "source": "Dil Aileleri Slayt 16",
    "question": "“yedi gün, kırk yıl, son durak, kara kutu” örnekleri Altay dillerinin hangi iki özelliğini gösterir?",
    "options": [
      "Ön ek kullanımı ve kökün değişmesi",
      "Söz dizimi SVO düzenindedir",
      "Ünsüz uyumu yerine vurgu sistemi kullanılır",
      "Sıfat önde; sayıdan sonra -lar gelmez",
      "Tamlanan önde gelir, soru eki kullanılmaz"
    ],
    "answer": "D",
    "explanation": "Dil Aileleri Slayt 16: Sıfatlar isimlerden önce kullanılır ve sayı sıfatlarından sonra gelen isimler çoğul eki almaz (yedi günler denmez)."
  },
  {
    "id": "d22",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Altay Dilleri — Tamlama Sırası",
    "source": "Dil Aileleri Slayt 15",
    "question": "“köyün yolu, kapı kolu, dar geçit” örneklerinde Altay dillerinin hangi yapısal kuralı görülür?",
    "options": [
      "Tamlanan önce, tamlayan sonra gelir.",
      "Tamlayan önce, tamlanan sonra gelir.",
      "Sayı sıfatları çoğul eki gerektirir.",
      "Kök ile ek arasında kaynaştırma bulunmaz.",
      "Çekim eki her zaman yapım ekinden önce gelir."
    ],
    "answer": "B",
    "explanation": "Dil Aileleri Slayt 15: Tamlamalarda tamlayan önce, tamlanan sonra gelir."
  },
  {
    "id": "d23",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Türkçe ve Macarca Ortaklığı",
    "source": "Dil Aileleri Slayt 16",
    "question": "Slayt 16’ya göre Türkçe ile Macarcadaki hangi ek dizilişi ortak bir özelliktir?",
    "options": [
      "Durum ekleri kökün önüne getirilir.",
      "Durum eki, çoğul ve iyelikten sonradır.",
      "Çoğul eki her zaman iyelik ekinden sonradır.",
      "İyelik ekleri soru ekinden sonra gelir.",
      "Yapım ekleri cümle sonunda ayrıca yazılır."
    ],
    "answer": "B",
    "explanation": "Dil Aileleri Slayt 16: Türkçede ve Macarcada durum ekleri, çoğul ve iyelik eklerinden sonra gelir (ev-ler-imiz-den)."
  },
  {
    "id": "d24",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Altay Dilleri — Eklerin İşlev Geçişi",
    "source": "Dil Aileleri Slayt 15",
    "question": "Altay dil ailesinin 10 özelliği arasında eklerin esnekliğiyle ilgili hangi bilgi yer alır?",
    "options": [
      "Soru ekleri hiçbir Altay dilinde bulunmaz.",
      "Yapım ekleri kökün başında yer alır.",
      "Eklerde çeşitlilik oldukça sınırlıdır.",
      "Tüm ekler yalnızca tek işlevle kullanılır.",
      "Bazı çekim ekleri yapım eki de olur."
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 15: Eklerdeki çeşitlilik dikkat çekicidir ve bazı ekler çekim eki olmalarına rağmen yapım eki olarak da kullanılabilir."
  },
  {
    "id": "d25",
    "scope": "final",
    "category": "dil_aileleri",
    "topic": "Dünya Haritası — Amerika & Okyanusya",
    "source": "Dil Aileleri Slayt 9",
    "question": "Slayt 9’daki dünya dilleri haritasında Amerika ve Okyanusya kıtaları için günümüzde hangi not düşülmüştür?",
    "options": [
      "Amerika kıtası Ural-Altay bölgesine girer.",
      "Okyanusya’da resmî diller Bantu kökenlidir.",
      "Kuzey Amerika’da ağırlıklı Çin-Tibet konuşulur.",
      "Avustralya’da en yaygın aile Hami-Sami’dir.",
      "Amerika’da daha çok Hint-Avrupa dilleri konuşulur."
    ],
    "answer": "E",
    "explanation": "Dil Aileleri Slayt 9: Günümüzde Amerika kıtasında daha çok Hint-Avrupa dilleri; Avustralya ve Yeni Zelanda’da ise daha çok İngilizce konuşulmaktadır."
  },
  {
    "id": "s01",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ses Özellikleri — İlk Hecede o/ö",
    "source": "Ses Bilgisi Slayt 3",
    "question": "“Tiyatro, salon, kolon, motor, kooperatif” sözcüklerinin Türkçe kökenli olmadığının en kesin fonetik kanıtı nedir?",
    "options": [
      "Küçük ünlü uyumunu koruyarak türemeleri",
      "Kelime sonunda sert ünsüz bulundurmaları",
      "Ünlü uyumuna göre tek heceli olmaları",
      "İlk hece dışında o/ö bulunması",
      "İki ünlünün başta yan yana gelmesi"
    ],
    "answer": "D",
    "explanation": "Ses Bilgisi Slayt 3 & Video H6: Türkçede /o/ ve /ö/ ünlüleri yalnızca ilk hecede bulunur (şimdiki zaman -yor eki hariç)."
  },
  {
    "id": "s02",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ses Özellikleri — l/r Başlangıcı",
    "source": "Video H6 + Ses Bilgisi Slayt 3",
    "question": "Anadolu halk ağzında “İrecep, İlimon, İleğen” biçimindeki söyleyişlerin sebebi Türkçenin hangi ses özelliğidir?",
    "options": [
      "Sözcük başında uzun ünlü aranması",
      "Başta /l/ ve /r/ sesi olmaması",
      "Kelime sonunda b, c, d, g olmaması",
      "Kökte ikiz ünsüzün bulunmaması",
      "İlk hecede yuvarlak ünlü bulunmaması"
    ],
    "answer": "B",
    "explanation": "Ses Bilgisi Slayt 3 & Video H6: Türkçe sözcükler /l/ ve /r/ ünsüzleriyle başlamaz; halk bu nedenle yabancı sözcüklerin başına ünlü getirerek söyler."
  },
  {
    "id": "s03",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ses Özellikleri — Çift Ünsüz Başlangıcı",
    "source": "Video H6 + Ses Bilgisi Slayt 3",
    "question": "Aşağıdaki sözcüklerden hangisi Türkçenin ses özelliklerine tümüyle UYGUN Türkçe kökenli bir sözcüktür?",
    "options": [
      "Plan",
      "Gözlük",
      "Radyo",
      "Bakkal",
      "Stres"
    ],
    "answer": "B",
    "explanation": "Plan ve stres başta çift ünsüz, radyo başta /r/, bakkal kökte ikiz ünsüz taşıdığı için yabancıdır. Gözlük tüm ses kurallarına uyar."
  },
  {
    "id": "s04",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ses Özellikleri — b, c, d, g Bitişi",
    "source": "Ses Bilgisi Slayt 3",
    "question": "Türkçede kelime sonunda /b/, /c/, /d/, /g/ yumuşak ünsüzleri bulunmaz; bunların sert karşılıkları hangisidir?",
    "options": [
      "h, p, ş, s",
      "m, n, r, l",
      "v, z, j, ş",
      "p, ç, t, k",
      "f, s, t, k"
    ],
    "answer": "D",
    "explanation": "Ses Bilgisi Slayt 3: Sözcük sonundaki b, c, d, g sesleri Türkçede p, ç, t, k olarak bulunur (kitab → kitap, derd → dert)."
  },
  {
    "id": "s05",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ses Özellikleri — İki Ünlü ve İkiz Ünsüz",
    "source": "Video H6",
    "question": "Aşağıdaki kelimelerin hangisi “kökte ikiz ünsüz bulunmaz” kuralına aykırı DEĞİLDİR (yani ekle oluşmuştur)?",
    "options": [
      "Battal (kök)",
      "Hammal (kök)",
      "Tahlil-ler",
      "Tellak (kök)",
      "Bakkal (kök)"
    ],
    "answer": "C",
    "explanation": "Video H6: Bakkal, tellak, hammal, battal kök hâlinde çift ünsüz taşır. 'tahlil-ler' örneğinde ise çift /l/ ekle ortaya çıkmıştır."
  },
  {
    "id": "s06",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Büyük Ünlü Uyumu — 7 Tek Şekilli Ek",
    "source": "Ses Bilgisi Slayt 4",
    "question": "Büyük ünlü uyumunu bozabilen 7 tek şekilli ek hangi seçenekte eksiksiz verilmiştir?",
    "options": [
      "-ki, -da, -yor, -lar, -gil, -ken, -lık",
      "-lar, -lik, -sız, -cı, -da, -den, -ın",
      "-ce, -ci, -cik, -rek, -im, -is, -it",
      "-ki,-ken,-yor,-leyin,-gil,-ımtırak,-daş",
      "-ma, -mek, -ip, -erek, -dık, -ecek, -miş"
    ],
    "answer": "D",
    "explanation": "Ses Bilgisi Slayt 4 & Video H6: -ki, -ken, -yor, -leyin, -gil, -(i)mtırak ve -daş ekleri tek şekilli olduğundan eklendikleri sözcüğün uyumunu bozabilir."
  },
  {
    "id": "s07",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Büyük Ünlü Uyumu — Aramama Kuralı",
    "source": "Ses Bilgisi Slayt 4",
    "question": "Aşağıdaki sözcük türlerinden hangilerinde büyük ünlü uyumu ARANMAZ?",
    "options": [
      "Çok heceli Türkçe fiiller",
      "Türemiş isimler ve sıfatlar",
      "Eş görevli ad tamlamaları",
      "Tek heceli ve birleşikler",
      "Çekim eki almış fiil kökleri"
    ],
    "answer": "D",
    "explanation": "Ses Bilgisi Slayt 4: Tek heceli sözcüklerde (ev, yol) ve birleşik sözcüklerde (hanımeli, bilgisayar) büyük ünlü uyumu aranmaz."
  },
  {
    "id": "s08",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Küçük Ünlü Uyumu",
    "source": "Ses Bilgisi Slayt 5",
    "question": "Küçük ünlü uyumuna göre yuvarlak bir ünlüden (o, ö, u, ü) sonra hangi ünlüler gelebilir?",
    "options": [
      "Düz-geniş (a, e) veya dar-yuvarlak",
      "Yalnızca düz-dar (ı, i) ünlüler",
      "Yalnızca geniş-yuvarlak (o, ö) ünlüler",
      "Yalnızca kalın ünlüler (a, ı, o, u)",
      "Bütün ünlüler sınırsızca gelebilir"
    ],
    "answer": "A",
    "explanation": "Ses Bilgisi Slayt 5: Yuvarlak ünlüden sonra ya düz-geniş (a, e) ya da dar-yuvarlak (u, ü) gelir. Düz-dar (ı, i) ve geniş-yuvarlak (o, ö) gelmez."
  },
  {
    "id": "s09",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Küçük Ünlü Uyumu — Aykırı Örnek",
    "source": "Ses Bilgisi Slayt 5",
    "question": "Aşağıdaki sözcüklerin hangisi küçük ünlü uyumuna UYMAZ?",
    "options": [
      "Yağmur",
      "Oduncu",
      "Kelebek",
      "Bilezik",
      "Gözlük"
    ],
    "answer": "A",
    "explanation": "Yağmur (a → u): Düz ünlü (a) sonrasında yuvarlak ünlü (u) gelemeyeceği için küçük ünlü uyumunu bozar (armut, çamur, kavun, karpuz gibi)."
  },
  {
    "id": "s10",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünlü Düşmesi — Türetme Sırasında",
    "source": "Video H6 + Ses Bilgisi",
    "question": "Aşağıdaki sözcüklerin hangisinde YAPIM EKİ alırken (türetme sırasında) ünlü düşmesi olmuştur?",
    "options": [
      "Oğlu",
      "Aklı",
      "Fethi",
      "Burnu",
      "Çevre"
    ],
    "answer": "E",
    "explanation": "Video H6: çevir-e → çevre, eğir-e → evre, kavuş-ak → kavşak, ayır-ıl- → ayrılmak, sarı-ar- → sararmak örnekleri türetme sırasında ünlü düşmesidir. Diğerleri çekim ekiyledir."
  },
  {
    "id": "s11",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünlü Düşmesi — Türetme Örnekleri",
    "source": "Video H6",
    "question": "“Kavşak, ayrılmak, sıyrılmak, sararmak, sızlamak” sözcüklerinin tamamında ortak olan ses olayı hangisidir?",
    "options": [
      "Ünlü düşmesi",
      "Ünlü daralması olayı",
      "Ünsüz düşmesi olayı",
      "Ünsüz türemesi (ikizleşme)",
      "Ünsüz yumuşaması olayı"
    ],
    "answer": "A",
    "explanation": "Video H6: kavuş-ak, ayır-ıl-, sıyır-ıl-, sarı-ar-, sızı-la- kelimelerinin tamamında yapım eki sırasında ünlü düşmesi vardır."
  },
  {
    "id": "s12",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünlü Düşmesi — Aşınma (Birleşik)",
    "source": "Video H6–H7",
    "question": "“Pazar ertesi → pazartesi”, “sütlü aş → sütlaç”, “ne için → niçin” örneklerindeki ses olayı hangisidir?",
    "options": [
      "Ünlü düşmesi",
      "Göçüşme (ses yer değişimi)",
      "Aykırılaşma (başkalaşma)",
      "Ünlü türemesi (yardımcı ses)",
      "Ünsüz benzeşmesi (sertleşme)"
    ],
    "answer": "A",
    "explanation": "Video H6 ve H7: Birleşik sözcüklerde yan yana gelen iki ünlünün veya hecenin kaynaşarak düşmesine aşınma (ünlü/hece düşmesi) denir."
  },
  {
    "id": "s13",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünsüz Düşmesi — Küçültme ve Türetme",
    "source": "Video H6",
    "question": "Aşağıdaki sözcüklerin hangisinde ÜNSÜZ DÜŞMESİ görülmez?",
    "options": [
      "Yükselmek",
      "Kaldırım",
      "Minicik",
      "Küçücük",
      "Gönlümüz"
    ],
    "answer": "E",
    "explanation": "Video H6: küçük-cük, minik-cik, yüksek-l-mek, kalk-dırım sözcüklerinde /k/ ünsüzü düşmüştür. 'gönlümüz' (gönül-ümüz) ise ünlü düşmesidir."
  },
  {
    "id": "s14",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünlü Türemesi",
    "source": "Video H6",
    "question": "“az-ı-cık, dar-a-cık, bir-i-cik, genç-e-cik” örneklerindeki ortak ses olayı hangisidir?",
    "options": [
      "Ünsüz türemesi",
      "Dudak ünsüzü benzeşmesi",
      "Ünlü düşmesi",
      "Ünlü türemesi",
      "Ünlü daralması"
    ],
    "answer": "D",
    "explanation": "Video H6: Küçültme eki (-cık/-cik) eklendiğinde araya tek bir ünlü girmesine ünlü türemesi denir."
  },
  {
    "id": "s15",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünsüz Türemesi — Şedde Rücu",
    "source": "Video H6",
    "question": "Recep Hoca’nın video derste “hakkı, sırrı, hissi” sözcüklerinin aslında Arapçada şeddeli olup ek alınca aslına döndüğünü belirttiği ses olayı hangisidir?",
    "options": [
      "Aykırılaşma (başkalaşma)",
      "Ünsüz türemesi",
      "Ünsüz tekleşmesi olayı",
      "Ünsüz yumuşaması (tonlulaşma)",
      "Ünsüz düşmesi olayı"
    ],
    "answer": "B",
    "explanation": "Video H6: hakk, sırr, hiss sözcükleri Türkçeye tek sesli girmiş, ünlü ek alınca şeddeli aslına rücu etmiştir. Dil bilgisinde bu olay 'ünsüz türemesi (ikizleşme)' olarak adlandırılır."
  },
  {
    "id": "s16",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünsüz Tekleşmesi",
    "source": "Video H6",
    "question": "“hammal → hamal”, “edebiyyat → edebiyat”, “medeniyyet → medeniyet” örneklerindeki ses olayı hangisidir?",
    "options": [
      "Göçüşme",
      "Ünsüz ikizleşmesi",
      "Ünsüz tekleşmesi",
      "Ünsüz benzeşmesi",
      "Ünsüz yumuşaması"
    ],
    "answer": "C",
    "explanation": "Video H6: Çift ünsüzlü yabancı sözcüklerin Türkçede tek ünsüze inmesine ünsüz tekleşmesi denir."
  },
  {
    "id": "s17",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünsüz Yumuşamasına Aykırılık",
    "source": "Ses Bilgisi Slayt 11–12",
    "question": "Aşağıdaki cümlelerin hangisinde ünsüz yumuşamasına aykırı bir sözcük YOKTUR?",
    "options": [
      "Bilgi üretimi son yıllarda arttı.",
      "Başarının ölçütü düzenli çalışmaktır.",
      "Çocuk elindeki topu bahçeye attı.",
      "Hukukun üstünlüğü herkes için gereklidir.",
      "Ağacın dalları meyveyle doluydu."
    ],
    "answer": "E",
    "explanation": "üret-im-i, ölç-üt-ü (-t yapım eki), hukuk-u (yabancı), top-u (tek heceli) sözcükleri yumuşamaya aykırıdır. 'ağaç-ın → ağacın' ise düzenli yumuşamadır."
  },
  {
    "id": "s18",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünsüz Benzeşmesi (Sertleşme)",
    "source": "Ses Bilgisi Slayt 13",
    "question": "“Yamaçtan inen yolcu, akşam karanlığında bir taşın üstünde oturmuştu.” cümlesinde kaç sözcükte ünsüz benzeşmesi vardır?",
    "options": [
      "Hiç yok",
      "1",
      "3",
      "2",
      "4"
    ],
    "answer": "D",
    "explanation": "yamaç-dan → yamaçtan (ç+d → ç+t) ve oturmuş-du → oturmuştu (ş+d → ş+t) olmak üzere 2 sözcükte ünsüz benzeşmesi (sertleşme) vardır."
  },
  {
    "id": "s19",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünlü Daralması — Tuzak Ayrımı",
    "source": "Ses Bilgisi Slayt 18–19",
    "question": "Aşağıdaki fiillerden hangisinde ünlü daralması YOKTUR?",
    "options": [
      "Anlıyorum",
      "Gözlüyorum",
      "Diyecekler",
      "Geçiyor",
      "İstiyoruz"
    ],
    "answer": "D",
    "explanation": "anla-yor, iste-yor, gözle-yor ve de-y-ecek fiillerinde geniş ünlüler (a/e) daralmıştır. 'geç-i-yor' fiilindeki -i- yardımcı ünlü olduğundan daralma yoktur."
  },
  {
    "id": "s20",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Ünlü Daralması — de- ve ye-",
    "source": "Ses Bilgisi Slayt 19",
    "question": "“de-” ve “ye-” fiillerinde “-yor” eki olmadan da hangi ünsüzün etkisiyle ünlü daralması görülür?",
    "options": [
      "-l-",
      "-s-",
      "-ş-",
      "-y-",
      "-n-"
    ],
    "answer": "D",
    "explanation": "Ses Bilgisi Slayt 19: de-y-ecek → diyecek ve ye-y-en → yiyen örneklerinde -y- kaynaştırma ünsüzü daralma yapar."
  },
  {
    "id": "s21",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Kaynaştırma Ünsüzleri",
    "source": "Video H7",
    "question": "Türkçede iki ünlü yan yana gelemeyeceği için araya giren kaynaştırma (koruyucu) ünsüzler hangileridir?",
    "options": [
      "y, ş, s, n",
      "b, c, d, g",
      "f, s, t, k",
      "p, ç, t, k",
      "m, n, r, l"
    ],
    "answer": "A",
    "explanation": "Video H7: Kaynaştırma ünsüzleri y, ş, s, n’dir (kapı-y-a, iki-ş-er, masa-s-ı, ev-i-n-e)."
  },
  {
    "id": "s22",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Dudak Ünsüzü Benzeşmesi (n–m)",
    "source": "Ses Bilgisi Slayt 22",
    "question": "“n–m” değişimi (dudak ünsüzü benzeşmesi) hangi sözcük grubunda yazıda GÖSTERİLMEZ?",
    "options": [
      "Tek heceli Türkçe fiillerde",
      "Geniş zaman eki alan fiillerde",
      "Yalnız yabancı kökenli sıfatlarda",
      "Küçültme eki alan isimlerde",
      "Özel adlar ve birleşik sözcüklerde"
    ],
    "answer": "E",
    "explanation": "Ses Bilgisi Slayt 22: saklambaç ve pembe gibi sözcüklerde yazıda gösterilirken; özel adlarda ve birleşik sözcüklerde (Safranbolu, sonbahar, onbaşı) yazıda gösterilmez."
  },
  {
    "id": "s23",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Aykırılaşma (Başkalaşma)",
    "source": "Ses Bilgisi Slayt 21",
    "question": "“attar → aktar”, “muşamma → muşamba”, “aşçı → ahçı” örneklerindeki ses olayı hangisidir?",
    "options": [
      "Aykırılaşma",
      "Göçüşme",
      "Ünsüz düşmesi",
      "Ünsüz türemesi",
      "Hece kaynaşması"
    ],
    "answer": "A",
    "explanation": "Ses Bilgisi Slayt 21: Birbirine benzeyen iki ünsüzden birinin bu benzerliği bozup farklılaşmasına aykırılaşma (başkalaşma) denir."
  },
  {
    "id": "s24",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Göçüşme (Metatez)",
    "source": "Ses Bilgisi Slayt 20",
    "question": "Halk ağzında “kiprik → kirpik”, “yanlış → yalnış”, “kibrit → kirbit” biçiminde iki ünsüzün yer değiştirmesine ne ad verilir?",
    "options": [
      "Ünsüz tekleşmesi",
      "Aykırılaşma",
      "Ünsüz yumuşaması",
      "Göçüşme (metatez)",
      "Dudak benzeşmesi"
    ],
    "answer": "D",
    "explanation": "Ses Bilgisi Slayt 20: Kelime içindeki iki sesin yer değiştirmesine göçüşme (metatez) denir."
  },
  {
    "id": "s25",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "Karma Paragraf Ses Olayı",
    "source": "Final Hazırlık Özgün",
    "question": "“Ufukta parıldayan sancağı gören kumandan, vaktini beklemeden kaleye doğru ilerliyor ve hissettiği heyecanı saklamıyordu.” cümlesinde hangi ses olayı YOKTUR?",
    "options": [
      "Ünsüz düşmesi",
      "Ünsüz yumuşaması",
      "Ünlü daralması",
      "Ünlü düşmesi",
      "Ünsüz benzeşmesi"
    ],
    "answer": "A",
    "explanation": "Ufukta/hissettiği (benzeşme), sancağı/hissettiği (yumuşama), vaktini (ünlü düşmesi), ilerliyor/saklamıyordu (ünlü daralması), hissettiği (ünsüz türemesi) vardır; ünsüz düşmesi yoktur."
  },
  {
    "id": "t01",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Muharrem Ergin — İçtimâî Müessese",
    "source": "Hafta 1 Slayt 8, Video H2",
    "question": "Muharrem Ergin’in dil tanımındaki “seslerden örülmüş içtimâî bir müessesedir” ifadesi neyi vurgular?",
    "options": [
      "Dilin toplumsal bir kurum olduğunu",
      "Dilin yalnız yazı kurallarıyla yaşadığını",
      "Dilin masa başında yapay kurulduğunu",
      "Dilin bireysel bir tercih olduğunu",
      "Dilin biyolojik bir refleks olduğunu"
    ],
    "answer": "A",
    "explanation": "Hafta 1 Slayt 8 & Video H2: İçtimâî müessese, dilin toplumun ortak uzlaşmasına dayalı toplumsal bir kurum olduğunu anlatır."
  },
  {
    "id": "t02",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Muharrem Ergin — 4 Sacayağı",
    "source": "Video H2",
    "question": "Muharrem Ergin’in klasik dil tanımındaki dört temel öge arasında aşağıdakilerden hangisi YER ALMAZ?",
    "options": [
      "İlk ortaya çıkış tarihinin bilinmesi",
      "Canlı bir varlık olması",
      "Tabiî bir vasıta olması",
      "Seslerden örülmüş toplumsal yapı olması",
      "Gizli anlaşmalar sistemi olması"
    ],
    "answer": "A",
    "explanation": "Video H2: Dilin temeli bilinmeyen zamanlarda atılmış gizli anlaşmalar sistemidir; ilk ortaya çıkış tarihi bilinmemektedir."
  },
  {
    "id": "t03",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Dilin Doğuş Kuramları — Yansıma",
    "source": "Hafta 1 Slayt 12, Video H2",
    "question": "Dilin, doğadaki seslerin ve hayvan seslerinin taklit edilmesiyle ortaya çıktığını savunan kuram hangisidir?",
    "options": [
      "İş Kuramı",
      "Ünlem Kuramı",
      "Güneş-Dil Kuramı",
      "Babil Kuramı",
      "Yansıma Kuramı"
    ],
    "answer": "E",
    "explanation": "Video H2: Doğadaki seslerin (şırıldamak, havlamak, çat-pat) taklit edilmesiyle dilin doğduğunu savunan görüş Yansıma Kuramı'dır."
  },
  {
    "id": "t04",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Psammetik Deneyi — bekos",
    "source": "Hafta 1 Slayt 16",
    "question": "Heredot’un aktardığı Firavun Psammetik deneyinde çocukların ilk söylediği “bekos” sözcüğü hangi dilde ve ne anlama gelmektedir?",
    "options": [
      "Frigce — Ekmek",
      "Mısırca — Anne",
      "Sümerce — Su",
      "Arapça — Tanrı",
      "Hititçe — Güneş"
    ],
    "answer": "A",
    "explanation": "Hafta 1 Slayt 16: 'bekos' kelimesinin Frigya dilinde 'ekmek' anlamına geldiği tespit edilmiş ve o deneyde en eski dilin Frigce olduğu varsayılmıştır."
  },
  {
    "id": "t05",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Babil Kulesi ve Kutsal Kitaplar",
    "source": "Hafta 1 Slayt 14–15",
    "question": "Tevrat’taki Babil Kulesi anlatısında dillerin çeşitlenmesinin sebebi aşağıdakilerden hangisi olarak gösterilir?",
    "options": [
      "Kibre karşı farklı diller verilmesi",
      "Ticaret yollarının dünyaya yayılması",
      "Çocukların ayrı kulübelerde büyütülmesi",
      "Büyük bir göç dalgasının başlaması",
      "İlk yazının Sümerlerde icat edilmesi"
    ],
    "answer": "A",
    "explanation": "Hafta 1 Slayt 15: Tanrı'ya ulaşmak için kule inşa eden insanların kibrini cezalandırmak adına her birine ayrı dil verilmiş ve kule yarım kalmıştır."
  },
  {
    "id": "t06",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Feraizcizâde — Persenk",
    "source": "Hafta 1 Slayt 17",
    "question": "“Persenk” adlı eserinde dünyanın ilk dilinin Türkçe olduğunu iddia eden yazar kimdir?",
    "options": [
      "Feraizcizâde M. Şâkir",
      "Bilgin Kaşgarlı Mahmud",
      "Yazar Şemseddin Sami",
      "Şair Ali Şîr Nevâî",
      "Prof. Muharrem Ergin"
    ],
    "answer": "A",
    "explanation": "Hafta 1 Slayt 17: Feraizcizâde Mehmed Şâkir 'Persenk' adlı eserinde dünyanın ilk dilinin Türkçe olduğunu ileri sürmüştür."
  },
  {
    "id": "t07",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Langage, Langue ve Parole",
    "source": "Hafta 1 Slayt 20–25",
    "question": "Saussure’ün “langage – langue – parole” üçlüsünde bireyin dili kişisel olarak icra edip kullanmasına ne ad verilir?",
    "options": [
      "Gösteren",
      "Parole (Söz)",
      "Belirtke",
      "Langue (Dil)",
      "Langage (Dil Yetisi)"
    ],
    "answer": "B",
    "explanation": "Doğuştan gelen biyolojik yetenek 'langage' (dil yetisi), toplumun ortak dizgesi 'langue' (dil), bireyin kişisel kullanımı 'parole' (söz) olarak adlandırılır."
  },
  {
    "id": "t08",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Recep Hoca — İşletim Sistemi Analojisi",
    "source": "Video H3–H4",
    "question": "Recep Hoca’nın “Dil bir işletim sistemidir” benzetmesi doğrudan hangi gerçeği açıklamaktadır?",
    "options": [
      "Konuşmanın doğuştan gelen refleks olmadığını",
      "Dilin bilgisayar programlarıyla üretildiğini",
      "İnsanın dili kadar düşünebildiğini",
      "Yazı dilinin sözlü dilden eski olduğunu",
      "Sadece yabancı dil bilenlerin zeki olduğunu"
    ],
    "answer": "C",
    "explanation": "Video H3–H4: RAM ve işlemci donanımsa işletim sistemi olmadan çalışmaz; beyin de donanımdır, düşünceyi çalıştıran işletim sistemi dil ve kelimelerdir."
  },
  {
    "id": "t09",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Recep Hoca — Kültür Kodlaması",
    "source": "Video H4",
    "question": "Türkçede taziye cümlelerinin ve akrabalık adlarının (elti, görümce, baldız, bacanak) İngilizceye göre çok zengin olması neyin kanıtıdır?",
    "options": [
      "Türkçenin İngilizceden daha yeni bir dil olduğunun",
      "İngilizcede hiç aile kavramı olmadığının",
      "Kültürün yalnız yazılı belgelerle aktarıldığının",
      "Dilin kültür ve aile bağlarını kodladığını",
      "Türkçenin bükümlü bir dil olduğunun"
    ],
    "answer": "D",
    "explanation": "Video H4: Dil bir sabit disk (veri saklama sistemi) gibi milletin kültürünü, aile ve sosyal ilişkilere verdiği önemi kelimelerde kodlar ve kuşaktan kuşağa aktarır."
  },
  {
    "id": "t10",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Göstergebilim — Gösterge Türleri",
    "source": "Hafta 1 Slayt 32–33",
    "question": "Kara bulutların yağmurun habercisi olması veya ateşin çıkması göstergebilime göre hangi gösterge türüdür?",
    "options": [
      "Dil göstergesi",
      "Belirti",
      "Simge",
      "İkon (Görüntüsel)",
      "Belirtke"
    ],
    "answer": "B",
    "explanation": "Kendiliğinden ve insan iradesi dışında ortaya çıkan doğal göstergelere 'belirti' denir."
  },
  {
    "id": "t11",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Dil Göstergesinin Nedensizliği",
    "source": "Hafta 1 Slayt 34",
    "question": "Dilde “gösteren” (ses kalıbı) ile “gösterilen” (kavram) arasındaki bağın nedensiz olması ne demektir?",
    "options": [
      "Bağın zorunlu olmayıp uzlaşmaya dayanması",
      "Yeryüzündeki tüm dillerde aynı kökün bulunması",
      "Bütün kelimelerin doğal sesleri taklit etmesi",
      "Her nesnenin dünyada tek evrensel adı olması",
      "Dilin her yıl dil kurultayıyla baştan yazılması"
    ],
    "answer": "A",
    "explanation": "Bir nesneye neden 'masa' veya 'kitap' dendiğinin fiziksel ya da mantıksal zorunluluğu yoktur; toplumun ortak uzlaşması (saymaca/nedensizlik) sonucudur."
  },
  {
    "id": "t12",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Klan-Delius Tespiti",
    "source": "Hafta 1 Ders Notu",
    "question": "Alman dilbilimci Prof. Dr. Giesela Klan-Delius’a göre Türk çocuklarının ana dillerini dünyada en erken yaşta (2–3 yaş) kurallı konuşabilmesinin sebebi nedir?",
    "options": [
      "Türkçede ünlü uyumunun bulunmaması",
      "Eklerin düzenli ve mantıklı olması",
      "Türkçede hiç yabancı kelime bulunmaması",
      "Cinsiyet ayrımlarının çok sade olması",
      "Tüm sözcüklerin tek heceli olması"
    ],
    "answer": "B",
    "explanation": "Türkçenin eklerinin lego taşları gibi düzenli, kurallı ve mantıksal olması erken yaşta dil hâkimiyetini kolaylaştırır."
  },
  {
    "id": "t13",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Dil Bilgisi, Filoloji ve Dil Bilimi",
    "source": "Hafta 1 Ders Notu",
    "question": "Bir milleti ve kültürü yazılı dil ve edebiyat belgeleri üzerinden tarihsel bağlamda inceleyen bilim dalı hangisidir?",
    "options": [
      "Dil bilgisi",
      "Filoloji",
      "Anlam bilimi",
      "Fonetik",
      "Göstergebilim"
    ],
    "answer": "B",
    "explanation": "Filoloji bir milleti ve kültürünü yazılı belgeler aracılığıyla tarihsel bağlamda inceler; Türk filolojisi uzmanlarına Türkolog denir."
  },
  {
    "id": "t14",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Türkçenin Coğrafi Yayılımı",
    "source": "Hafta 2 Slayt 50–51",
    "question": "Kaşgarlı Mahmud’un 11. yüzyılda “Rum diyarından Maçin’e değin” sözleriyle tarif ettiği saha bugün yaklaşık ne kadarlık bir coğrafyayı kapsar?",
    "options": [
      "12 milyon km² — 202+ milyon",
      "8 milyon km² — yaklaşık 120 milyon konuşur",
      "5 milyon km² — yaklaşık 100 milyon konuşur",
      "2 milyon km² — yaklaşık 60 milyon konuşur",
      "25 milyon km² — yaklaşık 400 milyon konuşur"
    ],
    "answer": "A",
    "explanation": "Hafta 2 Notları: Sahalin’den Atlas Okyanusu’na, Kuzey Buz Denizi’nden Basra Körfezi’ne yaklaşık 12 milyon km² alanda 202 milyondan fazla Türkçe konuşuru vardır."
  },
  {
    "id": "t15",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Türkçenin 3 Yazı Diline Ayrılması",
    "source": "Hafta 2 Slayt 21–23",
    "question": "13. yüzyılda Türk boylarının geniş coğrafyalara dağılarak Türkçenin doğu, kuzey ve batı yazı dillerine ayrılmasını tetikleyen büyük tarihî olay nedir?",
    "options": [
      "Talas Savaşı",
      "93 Harbi",
      "Kavimler Göçü",
      "Moğol İstilası",
      "Haçlı Seferleri"
    ],
    "answer": "D",
    "explanation": "13. yüzyıldaki Moğol İstilası Türkistan’daki boyların batıya ve kuzeye dağılmasına, dolayısıyla yazı dillerinin ayrışmasına yol açmıştır."
  },
  {
    "id": "t16",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Türk Lehçeleri — Oğuz Grubu",
    "source": "Hafta 2 Slayt 54",
    "question": "Aşağıdaki Türk lehçelerinden hangisi Güney-Batı (Oğuz) grubunda YER ALMAZ?",
    "options": [
      "Kırgız Türkçesi",
      "Azerbaycan Türkçesi",
      "Türkiye Türkçesi",
      "Türkmen Türkçesi",
      "Gagavuz Türkçesi"
    ],
    "answer": "A",
    "explanation": "Oğuz (Güney-Batı) grubu Türkiye, Azerbaycan, Türkmen ve Gagavuz Türkçelerinden oluşur. Kırgız Türkçesi Kıpçak (Kuzey-Batı) grubundadır."
  },
  {
    "id": "t17",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Türk Lehçeleri — Bulgar Grubu",
    "source": "Hafta 2 Slayt 54",
    "question": "Eski Lir grubu (Bulgar grubu) içinde yer alan günümüzdeki çağdaş Türk yazı dili hangisidir?",
    "options": [
      "Saha (Yakut) Türkçesi",
      "Özbek Türkçesi",
      "Hakas Türkçesi",
      "Tatar Türkçesi",
      "Çuvaş Türkçesi"
    ],
    "answer": "E",
    "explanation": "Çuvaş Türkçesi (Çuvaşça), Bulgar (Eski Lir) grubunun günümüzde yaşayan temsilcisidir."
  },
  {
    "id": "t18",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Karanlık Çağlar — Sümerce İlişkisi",
    "source": "Hafta 3–4 Notları",
    "question": "MÖ 4000–2000 yıllarında Mezopotamya’da konuşulan Sümercede kaç Türkçe kelime tespit edilmiştir?",
    "options": [
      "42",
      "149",
      "18",
      "540",
      "310"
    ],
    "answer": "B",
    "explanation": "Sümercede 149 Türkçe kelime tespit edilmiş olması Türkçenin en az 5500 yıllık köklü geçmişine işaret eder."
  },
  {
    "id": "t19",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Esik Kurganı Çanağı",
    "source": "Hafta 3–4 Slayt 5",
    "question": "Kazakistan Almatı yakınlarında bulunan ve üzerinde 26 harflik çözümlenememiş yazı taşıyan MÖ 4. yüzyıl bulgusu hangisidir?",
    "options": [
      "Tonyukuk Anıt Taşı",
      "Kül Tigin Anıt Taşı",
      "Bugut Taş Yazıtı",
      "Çoyr Taş Yazıtı",
      "Esik çanağı"
    ],
    "answer": "E",
    "explanation": "Esik Kurganı’nda çıkan gümüş çanak üzerindeki 26 harflik yazı henüz kesin çözümlenemediği için tarihlenen en eski metin Çoyr Yazıtı kabul edilir."
  },
  {
    "id": "t20",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Türkçenin 4 Tarihi Dönemi",
    "source": "Video H4",
    "question": "Recep Hoca’nın Video H4’te “sınavda bu dört dönemin ayrıntılarını soracağım” dediği doğru kronolojik sıra hangisidir?",
    "options": [
      "Karanlık Çağ → Harezm → Kıpçak → Uygur",
      "Eski Türkçe → Orta Türkçe → Yeni Türkçe → Çağdaş Türkçe",
      "Altayca → Osmanlıca → Çağatayca → Modern Türkçe",
      "Eski Türkçe → Yeni Türkçe → Orta Türkçe → Modern Türkçe",
      "İlk Türkçe → Göktürkçe → Uygurca → Karahanlıca"
    ],
    "answer": "B",
    "explanation": "Video H4: 1) Eski Türkçe (10. yy’a kadar), 2) Orta Türkçe (10–15. yy), 3) Yeni Türkçe (15–20. yy), 4) Çağdaş / Modern Türkçe (20. yy ve sonrası)."
  },
  {
    "id": "t21",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Bugut Yazıtı (582)",
    "source": "Hafta 3–4 Notları",
    "question": "I. Köktürk dönemine ait olup tepeliğinde kurttan süt emen çocuk figürü bulunan Bugut Yazıtı hangi dillerde yazılmıştır?",
    "options": [
      "Arapça ve Farsça",
      "Süryanice ve Grekçe",
      "Uygurca ve Tibetçe",
      "Köktürkçe ve Çince",
      "Soğdca ve Sanskritçe"
    ],
    "answer": "E",
    "explanation": "582 tarihli Bugut Yazıtı Türkçe değil, Soğdca ve Sanskritçe/Brahmi dillerindedir."
  },
  {
    "id": "t22",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Orhun Abideleri — Yazar ve Çözümleyici",
    "source": "Video H4 + Hafta 3–4",
    "question": "Köl Tigin ve Bilge Kağan yazıtlarının yazarı ile Orhun alfabesini 1893’te çözen Danimarkalı Türkolog kimlerdir?",
    "options": [
      "Bilge Kağan — Nikolay Yadrintsev",
      "Tonyukuk — Vilhelm Thomsen",
      "Yollug Tigin — Vilhelm Thomsen",
      "Vezir Tonyukuk — Wilhelm Radloff",
      "Yollug Tigin — Nikolay İlminsky"
    ],
    "answer": "C",
    "explanation": "Tonyukuk kendi yazıtını yazdırmıştır; Köl Tigin ve Bilge Kağan yazıtlarının yazarı Yollug Tigin’dir. Yazıtları 1893’te çözen Türkolog Vilhelm Thomsen’dir."
  },
  {
    "id": "t23",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Uygurların Yerleşik Hayata Geçişi",
    "source": "Video H4",
    "question": "Recep Hoca’nın üzerinde özellikle durduğu üzere, Uygurların göçebeliği bırakıp yerleşik hayata geçmesinin temel sebebi nedir?",
    "options": [
      "Orta Asya’da madenlerin tükenmesi",
      "Maniheizm’de canlı öldürme yasağı",
      "Uzak deniz ticaretine başlamaları",
      "Avrupa’dan mimari ustalar getirmeleri",
      "Çin ile yapılan askerî ittifak antlaşması"
    ],
    "answer": "B",
    "explanation": "Video H4: Maniheizm canlı öldürmeyi ve et yemeyi yasakladığından Uygurlar avcılığı bırakıp tarıma ve yerleşik hayata geçmiş; savaşçılıkları zayıflarken kültür ve sanatta büyük eserler vermişlerdir."
  },
  {
    "id": "t24",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Uygur Eserleri — Irk Bitig",
    "source": "Hafta 3–4 Slayt 17",
    "question": "Köktürk harfleriyle kâğıt üzerine yazılmış, 65 faldan oluşan ünlü Uygur dönemi eseri hangisidir?",
    "options": [
      "Irk Bitig",
      "Sekiz Yükmek",
      "Altun Yaruk",
      "Kalyanamkara",
      "Huastuanift"
    ],
    "answer": "A",
    "explanation": "Irk Bitig 65 faldan oluşan bir fal kitabıdır. Huastuanift ise Maniheist tövbe duasıdır."
  },
  {
    "id": "t25",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Kutadgu Bilig — 4 Alegorik Karakter",
    "source": "Video H5 + Hafta 3–4",
    "question": "Kutadgu Bilig’deki dört alegorik karakterden “Akıl / Anlayış” değerini temsil eden karakter hangisidir?",
    "options": [
      "Kün Togdı",
      "Odgurmış",
      "Ögdülmiş",
      "Tabgaç Buğra Han",
      "Ay Toldı"
    ],
    "answer": "C",
    "explanation": "Video H5: Kün Togdı = Adalet (törü), Ay Toldı = Saadet/Devlet (kut), Ögdülmiş = Akıl/Anlayış (ukuş), Odgurmış = Akıbet/Kanaat."
  },
  {
    "id": "t26",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Kutadgu Bilig — Sunulan Hükümdar",
    "source": "Video H5",
    "question": "Yusuf Has Hacib’in Kaşgar’da yazdığı ve ilk mesnevi ile ilk siyasetname sayılan Kutadgu Bilig kime sunulmuştur?",
    "options": [
      "Sultan Alp Arslan’a",
      "Muhammed Dâd İspehsalar’a",
      "Hüseyin Baykara’ya",
      "Halife El-Muktedî’ye",
      "Tabgaç Buğra Han’a"
    ],
    "answer": "E",
    "explanation": "Video H5: Kutadgu Bilig (1069–1070) Doğu Karahanlı hükümdarı Tabgaç Buğra Han’a sunulmuştur."
  },
  {
    "id": "t27",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Dîvânu Lugâti't-Türk — Amaç ve Sunum",
    "source": "Video H5 + Hafta 3–4",
    "question": "Kaşgarlı Mahmud, Dîvânu Lugâti't-Türk’ü hangi amaçla yazmış ve kime sunmuştur?",
    "options": [
      "Uygurlara ahlak vermek — Bögü Kağan",
      "Araplara Türkçe öğretmek — El-Muktedî Billah",
      "Moğollara tarih yazmak — Cengiz Han",
      "Farslara Türkçe öğretmek — Hüseyin Baykara",
      "Bizans’a çeviri yapmak — Konstantin"
    ],
    "answer": "B",
    "explanation": "Araplara Türkçeyi öğretmek ve Türkçenin Arapça kadar zengin olduğunu göstermek amacıyla yazılıp Bağdat’ta Abbasi Halifesi El-Muktedî Billah’a sunulmuştur."
  },
  {
    "id": "t28",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Atabetü'l-Hakayık ve Dîvân-ı Hikmet",
    "source": "Video H5",
    "question": "Karahanlı dönemindeki “14 bölümlük didaktik ahlak kitabı” ve “ilk Türk mutasavvıf şairin hikmet dörtlükleri” hangi ikilidir?",
    "options": [
      "Nehcü'l-Ferâdis — Kısasu'l-Enbiya (Harezm)",
      "Altun Yaruk — Huastuanift (Uygur dönemi)",
      "Kutadgu Bilig (1069) — Muhabbetnâme",
      "Atabetü'l-Hakayık — Dîvân-ı Hikmet",
      "Codex Cumanicus — Tazarrûnâme (Osmanlı)"
    ],
    "answer": "D",
    "explanation": "Video H5: Edib Ahmed Yüknekî'nin Atabetü'l-Hakayık'ı 14 bölümlük ahlak kitabıdır; Hoca Ahmed Yesevî'nin Dîvân-ı Hikmet'i ise tasavvufi dörtlüklerden oluşur."
  },
  {
    "id": "t29",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Hocanın Banko Sorusu — Muhâkemetü'l-Lugateyn",
    "source": "Video H5 (Banko +Puan)",
    "question": "Dîvânu Lugâti't-Türk’ten yaklaşık 400 yıl sonra, Farslara Türkçeyi öğretmek ve Türkçenin Farsçadan üstün olduğunu kanıtlamak için yazılan eser ve yazarı kimdir?",
    "options": [
      "Yunus Emre — Risaletü'n-Nushiyye (1307)",
      "Devlet adamı Sinan Paşa — Tazarrûnâme",
      "Şemseddin Sami — Kâmûs-ı Türkî (Sözlük)",
      "Ali Şîr Nevâî — Muhâkemetü'l-Lugateyn",
      "Nâsırüddin Rabguzî — Kısasu'l-Enbiya"
    ],
    "answer": "D",
    "explanation": "Video H5 Banko Soru: Çağatay sahasının en büyük şairi Ali Şîr Nevâî, 1499’da yazdığı Muhâkemetü'l-Lugateyn’de Türkçenin Farsçadan üstün olduğunu ispatlamıştır."
  },
  {
    "id": "t30",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Harezm ve Kıpçak Eserleri",
    "source": "Hafta 3–4 Slayt 21–22",
    "question": "13–16. yüzyıllarda Altın Ordu ve Memlûk sahasında gelişen Kıpçak Türkçesinin en ünlü iki dilli sözlüğü hangisidir?",
    "options": [
      "Muhâkemetü'l-Lugateyn",
      "Nehcü'l-Ferâdis",
      "Çarhname",
      "Codex Cumanicus",
      "Dîvânu Lugâti't-Türk"
    ],
    "answer": "D",
    "explanation": "Codex Cumanicus (Kumanların Kitabı), İtalyan ve Alman misyonerlerce derlenmiş en ünlü Kıpçak Türkçesi sözlüğüdür."
  },
  {
    "id": "t31",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Karamanoğlu Mehmet Bey Fermanı",
    "source": "Hafta 3–4 Notları",
    "question": "13 Mayıs 1277’de “divanda, dergâhta, bergâhta, mecliste ve meydanda Türkçeden başka dil konuşulmayacak” fermanını yayımlayan kimdir?",
    "options": [
      "Aydınlı Visali Bey",
      "K. Mehmet Bey",
      "Hoca Dehhani Efendi",
      "Şeyyad Hamza Efendi",
      "Yunus Emre (Taptuk)"
    ],
    "answer": "B",
    "explanation": "Karamanoğlu Mehmet Bey'in 13 Mayıs 1277 tarihli fermanı Anadolu'da Türkçeciliğin sembolüdür."
  },
  {
    "id": "t32",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Türki-i Basit ve Tazarrûnâme",
    "source": "Hafta 3–4 Slayt 31, 36",
    "question": "15. yüzyılda yabancı sözcük yoğunluğuna tepki olarak doğan Türki-i Basit akımının iki öncüsü kimdir?",
    "options": [
      "Ahmed Fakih ve Şeyyad Hamza",
      "Sinan Paşa ve Tursun Bey",
      "Ömer Seyfettin ve Ziya Gökalp",
      "Visali ve Tatavlalı Mahremi",
      "Mercimek Ahmet ve Aşıkpaşazade"
    ],
    "answer": "D",
    "explanation": "Türki-i Basit akımını Aydınlı Visali ve Tatavlalı Mahremi başlatmıştır. Süslü nesrin öncüsü Tazarrûnâme ise Sinan Paşa’nındır."
  },
  {
    "id": "t33",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Şemseddin Sami — Osmanlıca Eleştirisi",
    "source": "Hafta 3–4 Notları",
    "question": "“Osmanlıca bir dil değil, bir devlet adıdır; dilimizin asıl adı Lisan-ı Türkî’dir.” sözü kime aittir?",
    "options": [
      "Şemseddin Sami",
      "Ziya Gökalp",
      "Ömer Seyfettin",
      "Namık Kemal",
      "Ali Canip Yöntem"
    ],
    "answer": "A",
    "explanation": "Şemseddin Sami 'Osmanlıca' adlandırmasına karşı çıkıp asıl adın 'Lisan-ı Türkî' olduğunu savunmuştur."
  },
  {
    "id": "t34",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Yeni Lisan ve İstanbul Türkçesi",
    "source": "Hafta 3–4 Slayt 34, 38",
    "question": "1911’de Selanik’te Genç Kalemler dergisinde yayımlanan “Yeni Lisan” makalesinin yazarı ve esas alınan ağız hangisidir?",
    "options": [
      "Şemseddin Sami — Anadolu ağzı",
      "Ömer Seyfettin — İstanbul ağzı",
      "Ali Canip Yöntem — Selanik ağzı",
      "Ömer Seyfettin — Semerkant Türkçesi",
      "Ziya Gökalp — Konya ağzı"
    ],
    "answer": "B",
    "explanation": "Yeni Lisan makalesi Ömer Seyfettin’e aittir ve yazı dili olarak İstanbul konuşma dili (İstanbul Türkçesi) esas alınmıştır."
  },
  {
    "id": "t35",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "Harf ve Dil Devrimi Tarihleri",
    "source": "Hafta 3–4 Slayt 39–40",
    "question": "Türk Harf Devrimi’nin kabul tarihi/kanun numarası ile TDK’nin kuruluş tarihi hangisinde doğru verilmiştir?",
    "options": [
      "12 Temmuz 1932 (1353) — 1 Kasım 1928",
      "1 Kasım 1928 (430) — 26 Eylül 1932",
      "29 Ekim 1923 (1353) — 12 Temmuz 1932",
      "1 Kasım 1928 (1353) — 12 Temmuz 1932",
      "26 Eylül 1932 (430) — 1 Kasım 1928"
    ],
    "answer": "D",
    "explanation": "Harf Devrimi 1 Kasım 1928’de 1353 sayılı yasayla kabul edilmiştir; TDK (Türk Dili Tetkik Cemiyeti) 12 Temmuz 1932’de kurulmuş, ilk kurultay 26 Eylül 1932’de toplanmıştır (Dil Bayramı)."
  },
  {
    "id": "c01",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Dilin Özellikleri",
    "source": "ASÜ 2022–2023 Vize A-1",
    "question": "Aşağıdakilerden hangisi dilin özelliklerinden değildir?",
    "options": [
      "Dil canlı bir varlıktır.",
      "Dil milli kültürün bir aynasıdır.",
      "Gizli anlaşmalar sistemidir.",
      "Dillerin nasıl doğduğu net olarak bellidir.",
      "Kültür taşıyıcısıdır."
    ],
    "answer": "D",
    "explanation": "Yazı öncesi döneme ait sesli veya yazılı kayıt bulunmadığından dillerin nasıl doğduğu kesin olarak bilinmemektedir; bu konuda yalnızca kuramlar ileri sürülmüştür."
  },
  {
    "id": "c02",
    "scope": "vize",
    "category": "alfabe",
    "topic": "2022–2023 Çıkmış: Alfabeler",
    "source": "ASÜ 2022–2023 Vize A-2",
    "question": "Aşağıdakilerden hangisi Türklerin kullandığı alfabelerden değildir?",
    "options": [
      "Arap alfabesi",
      "Göktürk alfabesi",
      "Uygur alfabesi",
      "Hint alfabesi",
      "Latin alfabesi"
    ],
    "answer": "D",
    "explanation": "Slaytlarda sayılan 13 alfabe Köktürk, Mani, Soğut, Uygur, Brahmi, Tibet, Süryani, İbrani, Grek, Ermeni (Türkçe yazımında), Arap, Kiril ve Latin alfabeleridir. Hint alfabesi bu listede yer almaz."
  },
  {
    "id": "c03",
    "scope": "vize",
    "category": "dil_aileleri",
    "topic": "2022–2023 Çıkmış: Dil Aileleri",
    "source": "ASÜ 2022–2023 Vize A-3",
    "question": "Aşağıdaki dillerden hangisi cümle yapısı bakımından Türkçe ile benzerlik gösterir?",
    "options": [
      "Moğolca",
      "İngilizce",
      "Arapça",
      "Farsça",
      "Rusça"
    ],
    "answer": "A",
    "explanation": "Türkçe ve Moğolca Altay dil ailesi mensubudur; ikisinde de sondan ekleme ve özne-nesne-yüklem (SOV) söz dizimi görülür."
  },
  {
    "id": "c04",
    "scope": "vize",
    "category": "dil_aileleri",
    "topic": "2022–2023 Çıkmış: Ural-Altay",
    "source": "ASÜ 2022–2023 Vize A-4",
    "question": "Aşağıdakilerden hangisi Ural ve Altay dillerinin benzerliklerinden biri değildir?",
    "options": [
      "Tümce yapıları birbirinin aynısıdır.",
      "Eklemeli diller grubuna girer.",
      "Sözcük türetmede yapım ve çekim ekleri kullanılır.",
      "Ünlü uyumu vardır.",
      "Sözcük benzerlikleri mevcuttur."
    ],
    "answer": "E",
    "explanation": "Ural ve Altay kolları yapısal özellikler (eklemeli oluş, ünlü uyumu, cinsiyet yokluğu, tümce yapısı) bakımından benzerdir; ancak zamanla bağlar zayıfladığı için belirgin sözcük benzerlikleri yok denecek kadar azdır."
  },
  {
    "id": "c05",
    "scope": "vize",
    "category": "alfabe",
    "topic": "2022–2023 Çıkmış: İlk Alfabe",
    "source": "ASÜ 2022–2023 Vize A-5",
    "question": "Aşağıdakilerden hangisi Türklerin kullandığı ilk alfabedir?",
    "options": [
      "Arap alfabesi",
      "Göktürk alfabesi",
      "Uygur alfabesi",
      "Hint alfabesi",
      "Latin alfabesi"
    ],
    "answer": "B",
    "explanation": "Türkçenin Türkler tarafından kaydedildiği bilinen ilk düzenli ve resmî yazı sistemi, Türk damgalarından türeyen millî Göktürk (Köktürk / Runik) alfabesidir."
  },
  {
    "id": "c06",
    "scope": "vize",
    "category": "dil_aileleri",
    "topic": "2022–2023 Çıkmış: Sınıflandırma",
    "source": "ASÜ 2022–2023 Vize A-6",
    "question": "Diller hangi bakımlardan iki ana gruba ayrılır?",
    "options": [
      "yapı-ses",
      "ses-sözcük seçimi",
      "yapı-köken",
      "söz dizimi-kelime kökü",
      "hece-cümle"
    ],
    "answer": "C",
    "explanation": "Dünya dilleri 'köken (kaynak/akrabalık) bakımından' ve 'yapı bakımından' olmak üzere iki ana esasa göre sınıflandırılır."
  },
  {
    "id": "c07",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Karanlık Çağlar",
    "source": "ASÜ 2022–2023 Vize A-7",
    "question": "Aşağıdakilerden hangisi 'Türkçenin Karanlık Çağlarından' biridir?",
    "options": [
      "En Eski Türkçe Dönemi",
      "Orta Türkçe Dönemi",
      "Yeni Türkçe Dönemi",
      "Eski Türkçe Dönemi",
      "Modern Türkçe Dönemi"
    ],
    "answer": "A",
    "explanation": "Yazılı belge bulunmayan Karanlık Çağlar; Altay Dil Birliği, En Eski Türkçe ve İlk Türkçe devreleridir. Eski Türkçe ise belgeli dönemin başlangıcıdır."
  },
  {
    "id": "c08",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Karanlık Çağlar",
    "source": "ASÜ 2022–2023 Vize A-8",
    "question": "Aşağıdakilerden hangisi 'Türkçenin Karanlık Çağları' teriminin kullanılmasının sebeplerinden biri değildir?",
    "options": [
      "Bu dönemde Türkçenin müstakil bir dil olamaması",
      "Bu dönemdeki eserlerin tarihinin kesin olarak bilinmemesi",
      "Günümüze kadar ulaşmış belge yetersizliği",
      "Dillerin genel olarak Ana-Altayca içinde bulunması",
      "Bu dönemdeki yazılı eserlerin okunamaması"
    ],
    "answer": "B",
    "explanation": "Karanlık Çağlar denmesinin sebebi elde o devirden kalma yazılı veya sözlü belge bulunmamasıdır; olmayan bir eserin tarihinin kesin bilinmemesi gerekçe olamaz."
  },
  {
    "id": "c09",
    "scope": "vize",
    "category": "dil_aileleri",
    "topic": "2022–2023 Çıkmış: Yapı Sınıflaması",
    "source": "ASÜ 2022–2023 Vize A-9",
    "question": "Türkçe yapı olarak hangi dil grubuna dâhildir?",
    "options": [
      "Çekimli",
      "Tek heceli",
      "Bükümlü",
      "Çıkarmalı",
      "Eklemeli (Bitişken)"
    ],
    "answer": "E",
    "explanation": "Türkçe, köke yapım ve çekim eklerinin sondan getirildiği eklemeli (bitişken) bir dildir; kök değişmeden kalır."
  },
  {
    "id": "c10",
    "scope": "vize",
    "category": "dil_aileleri",
    "topic": "2022–2023 Çıkmış: Köken Sınıflaması",
    "source": "ASÜ 2022–2023 Vize A-10",
    "question": "Türkçe köken olarak hangi dil grubuna dâhildir?",
    "options": [
      "Hami-Sami",
      "Hint-Avrupa",
      "Bantu",
      "Ural-Altay",
      "Çin-Tibet"
    ],
    "answer": "D",
    "explanation": "Türkçe köken (kaynak) bakımından Ural-Altay dil ailesinin Altay kolunda yer alır."
  },
  {
    "id": "c11",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Orhun Abideleri",
    "source": "ASÜ 2022–2023 Vize A-11",
    "question": "'Türk' adının, Türk milletinin adının geçtiği ilk Türkçe metin aşağıdakilerden hangisidir?",
    "options": [
      "Divanü Lügati't-Türk",
      "Orhun Abideleri",
      "Kutadgu Bilig",
      "Sekiz Yükmek",
      "Divan-ı Hikmet"
    ],
    "answer": "B",
    "explanation": "II. Köktürk (Kutluk) Devleti döneminde VIII. yüzyılda dikilen Orhun Abideleri, 'Türk' adının geçtiği bilinen ilk Türkçe yazılı belgelerdir."
  },
  {
    "id": "c12",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Kutadgu Bilig",
    "source": "ASÜ 2022–2023 Vize A-12",
    "question": "'Türk İslam edebiyatının ilk ürünü' olma özelliğini gösteren eser aşağıdakilerden hangisidir?",
    "options": [
      "Divanü Lugati't-Türk",
      "Orhun Abideleri",
      "Kutadgu Bilig",
      "Irk Bitig",
      "Divan-ı Hikmet"
    ],
    "answer": "C",
    "explanation": "Yusuf Has Hacib tarafından 1069–1070 yıllarında yazılan Kutadgu Bilig, Türk-İslam edebiyatının bilinen ilk eseridir."
  },
  {
    "id": "c13",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Dîvânu Lugâti't-Türk",
    "source": "ASÜ 2022–2023 Vize A-13",
    "question": "'Türk dilinin ilk ansiklopedik Türk dili sözlüğü' olma özelliğini gösteren eser aşağıdakilerden hangisidir?",
    "options": [
      "Divanü Lugati't-Türk",
      "Orhun Abideleri",
      "Kutadgu Bilig",
      "Irk Bitig",
      "Divan-ı Hikmet"
    ],
    "answer": "A",
    "explanation": "Kaşgarlı Mahmud'un 1072–1077 arasında yazdığı Dîvânu Lugâti't-Türk, Türkçenin ilk ansiklopedik sözlüğü, ilk dil bilgisi kitabı ve ilk Türk dünyası haritasıdır."
  },
  {
    "id": "c14",
    "scope": "vize",
    "category": "alfabe",
    "topic": "2022–2023 Çıkmış: Alfabe Özellikleri",
    "source": "ASÜ 2022–2023 Vize A-14",
    "question": "Alfabelerle ilgili verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Orhon Yazıtları Göktürk alfabesi ile yazılmıştır.",
      "Türkler, Müslüman olduktan sonra da Uygur alfabesini kullanmışlardır.",
      "Arap alfabesi soldan sağa doğru yazılır.",
      "Kiril alfabesini kullanan Türk devletleri vardır.",
      "Türkiye, 1928 yılında Latin alfabesi kökenli yazı sistemine geçmiştir."
    ],
    "answer": "C",
    "explanation": "Arap alfabesi soldan sağa değil, sağdan sola doğru yazılır."
  },
  {
    "id": "c15",
    "scope": "vize",
    "category": "dil_aileleri",
    "topic": "2022–2023 Çıkmış: Yapı Sınıflaması",
    "source": "ASÜ 2022–2023 Vize A-15",
    "question": "Aşağıdaki dillerden hangisi çekimli (bükümlü) değildir?",
    "options": [
      "Çince",
      "Almanca",
      "Arapça",
      "İngilizce",
      "Farsça"
    ],
    "answer": "A",
    "explanation": "Çince tek heceli (ayrımlı) bir dildir. Almanca, İngilizce ve Farsça Hint-Avrupa; Arapça ise Sami bükümlü (çekimli) dildir."
  },
  {
    "id": "c16",
    "scope": "vize",
    "category": "dil_ve_tarih",
    "topic": "2022–2023 Çıkmış: Batı Türkçesi",
    "source": "ASÜ 2022–2023 Vize A-16",
    "question": "Aşağıdakilerden hangisi Batı Türkçesi devirlerindendir?",
    "options": [
      "Orta Türkçe",
      "İlk Türkçe",
      "Osmanlı Türkçesi",
      "Yeni Türkçe",
      "Çağatay Türkçesi"
    ],
    "answer": "C",
    "explanation": "Batı (Oğuz) Türkçesi üç devreye ayrılır: Eski Anadolu Türkçesi, Osmanlı Türkçesi ve Türkiye Türkçesi. Çağatay Türkçesi ise Doğu Türkçesidir."
  },
  {
    "id": "c17",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "2022–2023 Çıkmış: Büyük Ünlü Uyumu",
    "source": "ASÜ 2022–2023 Vize A-17",
    "question": "Aşağıdaki cümlelerin hangisinde sözcükler tümüyle büyük ünlü uyumuna uyar?",
    "options": [
      "Meydan yine hınca hınç doluydu.",
      "Bahçeye yeni fidanlar dikildi.",
      "Dudakları iyice büzülüp kaldı.",
      "Bu terazinin ayarı iyice bozuldu.",
      "Makineye gereken ayarı veremedi."
    ],
    "answer": "C",
    "explanation": "C şıkkında dudakları (u-a-a-ı kalın), iyice (i-i-e ince), büzülüp (ü-ü-ü ince), kaldı (a-ı kalın) sözcüklerinin tümü büyük ünlü uyumuna uyar. Diğer şıklarda meydan, bahçeye, terazi, makine sözcükleri uyumu bozar."
  },
  {
    "id": "c18",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "2022–2023 Çıkmış: Ses Olayları",
    "source": "ASÜ 2022–2023 Vize A-18",
    "question": "'Verdiği her uzun aranın ardından yeni albümüyle gönlümüzü fethetmeyi başaran pop müziği sanatçısı, bu kez eski şarkılarını yeniden yorumlayarak geçmişe bugünün penceresinden bakıyor ve dinleyiciyi yine oldukça etkiliyor.' Bu cümlede aşağıdaki ses olaylarından hangisi yoktur?",
    "options": [
      "Ünlü Daralması",
      "Ünlü Düşmesi",
      "Ünsüz Türemesi",
      "Ünsüz Yumuşaması",
      "Ünsüz Benzeşmesi"
    ],
    "answer": "C",
    "explanation": "verdiği/ardından/müziği (yumuşama), gönlümüzü/fethetmeyi (ünlü düşmesi), sanatçısı (benzeşme), etkiliyor (etki-le-yor: daralma) vardır; ünsüz türemesi (ikizleşme) yoktur."
  },
  {
    "id": "c19",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "2022–2023 Çıkmış: Ses Olayları",
    "source": "ASÜ 2022–2023 Vize A-19",
    "question": "'Önce baygın bir iniltiydi yamaçtan duyulan, sonra bir gölge belirmişti kuş uçmaz yoldan; köylünün titreterek bağrı yanık toprağını inliyor, baktım, uzaktan görünen bir kağnı.' Bu dizelerde verilen ses olaylarından hangisi yoktur?",
    "options": [
      "Ünlü Düşmesi",
      "Ünsüz Yumuşaması",
      "Ünsüz Benzeşmesi",
      "Ünlü Daralması",
      "Ünsüz Düşmesi"
    ],
    "answer": "E",
    "explanation": "iniltiydi/bağrı (ünlü düşmesi), yamaçtan/belirmişti/uzaktan (benzeşme), toprağını (yumuşama), inliyor (inle-yor: daralma) vardır; ünsüz düşmesi yoktur."
  },
  {
    "id": "c20",
    "scope": "vize",
    "category": "ses_bilgisi",
    "topic": "2022–2023 Çıkmış: Ses Olayları",
    "source": "ASÜ 2022–2023 Vize A-20",
    "question": "'Eskiden ülkelerin zenginliğinin ölçütü, sahip olunan toprak ve doğal kaynakların miktarıydı; zenginleşmenin yolu, daha geniş topraklara hükmetmekten geçiyordu. 20. yüzyılın ikinci yarısında bilimsel araştırmalara ağırlık vermesiyle bu anlayış değişti, bilgi üretimi önem kazandı.' Bu parçada aşağıdaki ses olaylarından hangisi yoktur?",
    "options": [
      "Ünlü Düşmesi",
      "Ünsüz Yumuşaması",
      "Ünlü Daralması",
      "Ünsüz Benzeşmesi",
      "Ünsüz Yumuşamasına Aykırı Sözcük"
    ],
    "answer": "C",
    "explanation": "zenginliğinin (zenginlik-i → k > ğ ünsüz yumuşaması; 'ağırlık' kelimesinde yumuşama yoktur), miktarıydı/hükmetmekten (ünlü düşmesi), hükmetmekten/değişti (ünsüz benzeşmesi), ölçütü/üretimi (yumuşamaya aykırılık) vardır. 'geçiyordu' fiilindeki -i- yardımcı ünlü olduğundan ünlü daralması yoktur."
  }
];

const FIXED_EXAMS = [
  {
    "id": 1,
    "label": "Prova 1 — Final Çekirdek I",
    "badge": "Final Odaklı",
    "desc": "10 Noktalama + 5 Alfabeler + 5 Dil Aileleri (yalnız final slaytları).",
    "ids": [
      "n01",
      "n02",
      "n04",
      "n06",
      "n08",
      "n09",
      "n10",
      "n11",
      "n15",
      "n22",
      "a01",
      "a05",
      "a08",
      "a11",
      "a19",
      "d01",
      "d02",
      "d07",
      "d10",
      "d14"
    ]
  },
  {
    "id": 2,
    "label": "Prova 2 — Final Çekirdek II (Tuzaklar)",
    "badge": "Final Odaklı",
    "desc": "10 Noktalama UYARI tuzağı + 5 Alfabe detayı + 5 Dil Aileleri kuralı.",
    "ids": [
      "n03",
      "n12",
      "n13",
      "n16",
      "n17",
      "n18",
      "n19",
      "n20",
      "n31",
      "n35",
      "a06",
      "a16",
      "a18",
      "a26",
      "a30",
      "d03",
      "d09",
      "d13",
      "d18",
      "d20"
    ]
  },
  {
    "id": 3,
    "label": "Prova 3 — Final Çekirdek III (Kesme & Çizgiler)",
    "badge": "Final Odaklı",
    "desc": "10 Kesme/Tırnak/Çizgi + 5 Alfabe + 5 Yapı ve Altay Özellikleri.",
    "ids": [
      "n23",
      "n24",
      "n27",
      "n36",
      "n41",
      "n43",
      "n48",
      "n53",
      "n54",
      "n55",
      "a03",
      "a10",
      "a21",
      "a28",
      "a33",
      "d05",
      "d12",
      "d16",
      "d21",
      "d23"
    ]
  },
  {
    "id": 4,
    "label": "Prova 4 — Tüm Dönem Kümülatif I",
    "badge": "Final + Vize",
    "desc": "7 Noktalama + 4 Alfabe + 3 Dil Aileleri + 3 Ses Bilgisi + 3 Dil ve Tarih.",
    "ids": [
      "n05",
      "n28",
      "n32",
      "n42",
      "n49",
      "n51",
      "n56",
      "a02",
      "a07",
      "a17",
      "a24",
      "d04",
      "d11",
      "d19",
      "s01",
      "s06",
      "s10",
      "t01",
      "t08",
      "t23"
    ]
  },
  {
    "id": 5,
    "label": "Prova 5 — Tüm Dönem Büyük Prova",
    "badge": "Final + Vize",
    "desc": "6 Noktalama + 4 Alfabe + 3 Dil Aileleri + 4 Ses Bilgisi + 3 Dil ve Tarih.",
    "ids": [
      "n34",
      "n45",
      "n47",
      "n52",
      "n57",
      "n60",
      "a04",
      "a22",
      "a27",
      "a32",
      "d08",
      "d15",
      "d22",
      "s12",
      "s15",
      "s17",
      "s19",
      "t20",
      "t25",
      "t29"
    ]
  },
  {
    "id": 6,
    "label": "Prova 6 — 2022–2023 Çıkmış Sınav (A Grubu)",
    "badge": "Gerçek Çıkmış",
    "desc": "ASÜ 2022–2023 A Grubu 20 sorusunun tamamı ve slayt çözümleri.",
    "ids": [
      "c01",
      "c02",
      "c03",
      "c04",
      "c05",
      "c06",
      "c07",
      "c08",
      "c09",
      "c10",
      "c11",
      "c12",
      "c13",
      "c14",
      "c15",
      "c16",
      "c17",
      "c18",
      "c19",
      "c20"
    ]
  }
];
