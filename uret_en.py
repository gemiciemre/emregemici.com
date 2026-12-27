"""İngilizce sayfayı Türkçe sayfadan üretir: python3 uret_en.py
Yapıyı yalnızca site/index.html'de değiştir, sonra bunu çalıştır. Çevrilmeyen Türkçe metin kalırsa durur."""
import os,re
R=os.path.dirname(os.path.abspath(__file__))+'/site/'
s=open(R+'index.html').read()
AD={'hakkimda':'about','deneyim':'experience','yazilarim':'writing','iletisim':'contact','appgeode':'appgeode'}
# (Türkçe, İngilizce, kaç yerde geçtiği)
M=[
('<html lang="tr" data-tema="acik">','<html lang="en" data-tema="acik" data-kok="../">',1),
('<title>Emre Gemici, Bilgisayar Mühendisi</title>','<title>Emre Gemici, Computer Engineer</title>',1),
('Bilgisayar mühendisi ve mobil uygulama geliştirici. AppGeode çatısı altında InvenTally, Sprig ve Wrenstitch’i geliştiriyor.','Computer engineer and mobile app developer. Maker of InvenTally, Sprig and Wrenstitch under AppGeode.',2),
('og:title" content="Emre Gemici, Bilgisayar Mühendisi"','og:title" content="Emre Gemici, Computer Engineer"',1),('content="tr_TR"','content="en_US"',1),
('og:url" content="https://emregemici.com/"','og:url" content="https://emregemici.com/en/"',1),('paylasim-tr.jpg','paylasim-en.jpg',1),
('<link rel="canonical" href="https://emregemici.com/">','<link rel="canonical" href="https://emregemici.com/en/">',1),
('<a class="dil" href="en/" hreflang="en" lang="en" aria-label="English">EN</a>','<a class="dil" href="../" hreflang="tr" lang="tr" aria-label="Türkçe">TR</a>',1),
# ana ekran
('<strong>Bilgisayar Mühendisi</strong> <span>Mobil Uygulama Geliştirici</span>','<strong>Computer Engineer</strong> <span>Mobile App Developer</span>',1),
('Fikirleri uçtan uca ürüne dönüştürüyorum. AppGeode çatısı altında geliştirdiğim üç uygulama şimdiden yayında.','I turn ideas into finished products, end to end. The three apps I’ve built under AppGeode are&nbsp;already&nbsp;live.',1),
('Kendi uygulamalarımı yaptığım stüdyo.','The studio where I make my own apps.',1),
('Kendi uygulama stüdyom.','My own app studio.',1),
('Stok sayımı','Stock counting',2),
# ana ekran kartında yer dar, adlar kısa
('<small>Okuduğunu hatırla','<small>Spaced repetition',1),('<small>Kanaviçe desenleri','<small>Cross-stitch',1),
('Okuduğunu hatırla','Remember what you read',1),('Kanaviçe desenleri','Cross-stitch patterns',1),
('<b>Kurucu</b>AppGeode</span><time>Bugün</time>','<b>Founder</b>AppGeode</span><time>Present</time>',1),
('<b>iOS Geliştirici</b>','<b>iOS Engineer</b>',1),
('<b>Bursiyer</b>Google Akademi','<b>Scholar</b>Google Academy',1),
('<b>Sistem Yöneticisi</b>Kamu kurumu','<b>System Admin</b>Public sector',1),
('aria-label="Deneyim"','aria-label="Experience"',1),('aria-hidden="true">Deneyim<','aria-hidden="true">Experience<',1),
('aria-label="Yazılarım: Grand','aria-label="Writing: Grand',1),('aria-hidden="true">Yazılarım<','aria-hidden="true">Writing<',1),
('aria-label="İletişime geç"','aria-label="Get in touch"',1),('aria-hidden="true">İletişim<','aria-hidden="true">Contact<',1),
('İletişime <br>geç','Get in <br>touch',2),('Yeni işlere açık','Open to new work',2),
('aria-label="Bağlantılar"','aria-label="Links"',1),('aria-label="Hakkımda"','aria-label="About"',1),('aria-label="Koyu görünüm"','aria-label="Dark appearance"',1),
('aria-label="Kapat, ana ekrana dön"','aria-label="Close and return to the home screen"',5),('aria-label="Ana ekrana dön"','aria-label="Return to the home screen"',5),
# hakkımda
('tabindex="-1">Hakkımda<','tabindex="-1">About<',1),
('Merhaba, ben <span class="bir">','Hi, I’m <span class="bir">',1),('aria-label="Fotoğrafı büyüt"','aria-label="Enlarge the photo"',1),
('Bilgisayar mühendisiyim. Mobil uygulamaları tasarımı, yazılımı ve testleriyle bir bütün olarak geliştiriyorum.','I’m a computer engineer. I&nbsp;build mobile apps end to end: design, code and testing.',1),
('Kariyerime sistem yöneticisi olarak başladım. Bu deneyimin etkisiyle bir uygulamanın arayüzü kadar altyapısına da önem veriyorum.','I started my career as a system administrator. That’s why I care as much about an app’s infrastructure as&nbsp;its&nbsp;interface.',1),
('<p><a class="uy"','<p>I built <a class="uy"',1),
('Sprig</a> ve <span class="bir">','Sprig</a> and <span class="bir">',1),
('Wrenstitch</a>’i</span> bu yaklaşımla geliştirdim. Yapay zekâdan hem geliştirirken hem de ürünlerin içinde&nbsp;yararlanıyorum.','Wrenstitch</a></span> with that in mind. I&nbsp;use AI both while building and inside the products.',1),
('>İletişime geç</a>','>Get in touch</a>',1),('cv/Emre_Gemici_CV_TR.pdf','cv/Emre_Gemici_CV_EN.pdf',1),('CV’mi indir','Download CV',1),
# deneyim
('tabindex="-1">Deneyim<','tabindex="-1">Experience<',1),('<span class="yl">Bugün</span>','<span class="yl">Present</span>',1),
('<h2>Kurucu ve Mobil Uygulama Geliştirici</h2><p class="rl">AppGeode</p><p>InvenTally, Sprig ve Wrenstitch’i uçtan uca geliştirdim. Üçü&nbsp;de yayında.</p>','<h2>Founder and Mobile App Developer</h2><p class="rl">AppGeode</p><p>Built InvenTally, Sprig and Wrenstitch from idea to release. All&nbsp;three&nbsp;are&nbsp;live.</p>',1),
('<h2>iOS Geliştirici</h2><p class="rl">Abonesepeti</p><p>100’den fazla ekranı SwiftUI ile yeniden tasarladım, yükleme sürelerini&nbsp;%35&nbsp;azalttım.</p>','<h2>iOS Engineer</h2><p class="rl">Abonesepeti</p><p>Redesigned more than 100 screens with SwiftUI and cut load times by&nbsp;35%.</p>',1),
('<h2>Mobil Uygulama Geliştirici (Bursiyer)</h2><p class="rl">Google Oyun ve Uygulama Akademisi</p><p>Flutter, yapay zekâ ve proje yönetimi eğitimi aldım.</p>','<h2>Mobile Application Developer (Scholar)</h2><p class="rl">Google Game and Application Academy</p><p>Trained in Flutter, AI and project management.</p>',1),
('<h2>Android Geliştirici</h2><p class="rl">Bağımsız Geliştirici</p><p>Kotlin ve Jetpack Compose ile Android uygulamaları geliştirdim.</p>','<h2>Android Developer</h2><p class="rl">Independent Developer</p><p>Built Android apps with Kotlin and Jetpack Compose.</p>',1),
('<h2>Sistem Yöneticisi</h2><p class="rl">Kamu Kurumu</p><p>1.000’den fazla kişinin kullandığı Cisco ağlarını ve veri merkezini yönettim.</p>','<h2>System Administrator</h2><p class="rl">Public Sector Organization</p><p>Managed the Cisco networks and data center used by more than 1,000 people.</p>',1),
# yazılarım
('tabindex="-1">Yazılarım<','tabindex="-1">Writing<',1),('Ağustos 2025, İngilizce','August 2025',1),
('Bir uygulama ağır bir iş yaparken ekranı nasıl akıcı kalır? iOS’ta bunu sağlayan kuyrukları, öncelikleri ve sık yapılan hataları örneklerle anlattım.','How does the screen stay smooth while an app does heavy work? I&nbsp;explain the queues and priorities behind it on iOS, and the common mistakes, with&nbsp;examples.',1),
('<span>Ağır iş arka planda yapılır.','<span>Heavy work goes here.',1),('<span>Ekran ana kuyrukta yenilenir.','<span>Screen updates go here.',1),
('Ağır iş arka planda yapılır.','Heavy work runs in the background.',1),('Ekran ana kuyrukta yenilenir.','The screen updates on the main queue.',1),('Medium’da oku','Read on Medium',1),
# iletişim
('Yeni bir rol ya da proje için bana yazabilirsin. Tanışmaktan memnun olurum.','Have a role or project in mind? I’d&nbsp;be&nbsp;glad&nbsp;to&nbsp;hear&nbsp;from&nbsp;you.',1),
('Tam zamanlı iş','Full-time roles',1),('Ekibinden ve rolden biraz bahsedersen sevinirim.','It helps if you tell me a little about the team and the role.',1),
('Danışmanlık','Consulting',1),('Fikrin henüz netleşmemiş olsa da olur, birlikte düşünebiliriz.','Your idea can still be rough. We&nbsp;can think it through together.',1),
('LinkedIn’den yaz','Message on LinkedIn',1),
('merhaba@emregemici.com','hello@emregemici.com',2),
# appgeode
('Kendi uygulamalarımı geliştirdiğim bağımsız stüdyom. Tasarım, yazılım, test ve kullanıcı desteğini kendim&nbsp;yürütüyorum.','My independent studio, where I build my own apps. I handle everything myself, from design and code to testing and&nbsp;user&nbsp;support.',1),
('appgeode.com’a git','Visit appgeode.com',1),
('alt="InvenTally ekranı"','alt="InvenTally screen"',1),('alt="Sprig ekranı"','alt="Sprig screen"',1),('alt="Wrenstitch ekranı"','alt="Wrenstitch screen"',1),
('</b>Bilgisayar Mühendisi</p>','</b>Computer Engineer</p>',1),('aria-label="Kapat"','aria-label="Close"',1),
]
s,n=re.subn(r'<script id="dil-sec">.*?</script>\n','',s,flags=re.S);assert n==1  # yönlendirme yalnızca kök sayfada
for a,b,n in M:
    assert s.count(a)==n,f'{s.count(a)} kez bulundu, {n} bekleniyordu: {a}'
    s=s.replace(a,b)
for tr,en in AD.items():
    s=s.replace(f'href="#{tr}"',f'href="#{en}"').replace(f'<section class="app" id="{tr}"',f'<section class="app" id="{tr}" data-ad="{en}"')
s=re.sub(r'(href|src)="(img|font|cv)/',r'\1="../\2/',s).replace('href="stil.css','href="../stil.css').replace('src="js.js','src="../js.js').replace("l.href='img/","l.href='../img/")
gor=re.sub(r'<script.*?</script>|<!--.*?-->','',s,flags=re.S).replace('aria-label="Türkçe"','')
kal=re.findall(r'[^<>"]*[çğıöşüÇĞİÖŞÜ][^<>"]*',gor);assert not kal,kal
os.makedirs(R+'en',exist_ok=True);open(R+'en/index.html','w').write(s);print('yazıldı',len(s))
