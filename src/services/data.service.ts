import { Injectable, signal } from '@angular/core';

export interface Project {
  id: string;
  name: string;
  location: string;
  type?: string;
  description: string;
  price?: string;
  features: string[];
  images: string[];
}

export interface Developer {
  id: string;
  name: string;
  logoUrl?: string;
  projects: Project[];
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly developersData: Developer[] = [
    {
      id: "emaar",
      name: "إعمار العقارية",
      logoUrl: "https://www.emaar.com/wp-content/themes/emaar/assets/images/emaar-logo-white.svg",
      projects: [
        {
          id: "dubai-hills-estate",
          name: "دبي هيلز إستيت",
          location: "شارع أم سقيم – دبي",
          type: "شقق وفيلات فاخرة",
          description: "مجتمع أخضر يمتد على أكثر من 2,700 فدان، يجمع بين الرفاهية والطبيعة مع إطلالات بانورامية خلابة.",
          price: "تبدأ من 731,888 درهم",
          features: ["ملعب غولف عالمي 18 حفرة", "حدائق خضراء شاسعة", "مدارس ومرافق مجتمعية"],
          images: [
            "Images/Emaar_Properties/Dubai_Hills_Estate/image_1.jpg",
            "Images/Emaar_Properties/Dubai_Hills_Estate/image_3.webp",
            "Images/Emaar_Properties/Dubai_Hills_Estate/image_4.jpeg",
            "Images/Emaar_Properties/Dubai_Hills_Estate/image_5.jpg",
          ],
        },
        {
          id: "dubai-creek-harbour",
          name: "دبي كريك هاربر",
          location: "بجوار محمية رأس الخور",
          type: "شقق، بنتهاوس، فيلات",
          description: "حي ساحلي فاخر يجمع بين الفخامة والطبيعة مع إطلالات على المارينا وبرج دبي كريك.",
          price: "تبدأ من 1,052,888 درهم",
          features: ["مارينا يخوت خاصة", "مساحات خضراء 500,000 م²", "قرب محمية رأس الخور"],
          images: [
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_1.jpg",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_2.png",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_4.jpg",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_5.jpg",
          ],
        },
        {
          id: "arabian-ranches-iii",
          name: "المرابع العربية 3",
          location: "دبي لاند",
          description: "مجتمع سكني فاخر يوفر فلل وتاون هاوس بتصاميم عصرية ومرافق متكاملة للحياة العائلية.",
          features: ["نادي مجتمعي", "حدائق وملاعب", "مسارات للمشي والدراجات"],
          images: [
            "Images/Emaar_Properties/Emaar_South/image_1.jpg",
            "Images/Emaar_Properties/Emaar_South/image_2.webp",
            "Images/Emaar_Properties/Emaar_South/image_3.jpg",
            "Images/Emaar_Properties/Emaar_South/image_4.webp",
          ],
        },
        {
          id: "the-oasis",
          name: "ذا أواسيس",
          location: "بالقرب من شارع الشيخ زايد بن حمدان",
          type: "فيلات وقصور فاخرة",
          description: "ملاذ فخم بمساحة 100 مليون قدم مربع، يدمج بين المسطحات المائية والطبيعة الخضراء والتصميم العصري.",
          price: "من 5 ملايين إلى 36 مليون درهم",
          features: ["قنوات مائية", "بحيرات وحدائق", "مجتمع مغلق آمن"],
          images: [
            "Images/Emaar_Properties/The_Oasis/image_2.jpg",
            "Images/Emaar_Properties/The_Oasis/image_3.jpg",
            "Images/Emaar_Properties/The_Oasis/image_4.webp",
            "Images/Emaar_Properties/The_Oasis/image_5.jpg",
          ],
        },
        {
          id: "emaar-beachfront",
          name: "إعمار بيتشفرونت",
          location: "بين نخلة جميرا ومرسى دبي",
          description: "مجتمع ساحلي حصري يوفر شققًا فاخرة مع إطلالات بحرية خلابة ووصول خاص للشاطئ.",
          features: ["وصول خاص للشاطئ", "إطلالات بانورامية على البحر", "مرافق على طراز المنتجعات"],
          images: [
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_1.jpg",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_2.png",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_4.jpg",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_5.jpg",
          ],
        },
        {
          id: "creek-waters",
          name: "خور دبي رزيدنس",
          location: "دبي كريك هاربر",
          description: "برج سكني يجمع بين التصميم الحضري الأنيق والإطلالات المائية الساحرة على خور دبي.",
          features: ["شقق فاخرة", "إطلالات على الخور", "مرافق ترفيهية متكاملة"],
          images: [
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_1.jpg",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_2.png",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_4.jpg",
            "Images/Emaar_Properties/Dubai_Creek_Harbour/image_5.jpg",
          ],
        },
      ],
    },
    {
      id: "nakheel",
      name: "نخيل العقارية",
      logoUrl: "https://www.nakheel.com/assets/images/logo-white.svg",
      projects: [
        {
          id: "palm-jumeirah",
          name: "نخلة جميرا",
          location: "الخليج العربي – دبي",
          description: "جزيرة أيقونية على شكل نخلة تضم أفخم الفنادق والفلل والشقق السكنية في العالم.",
          features: ["شواطئ خاصة", "فنادق عالمية", "مطاعم ومتاجر فاخرة"],
          images: [
            "Images/Nakheel_Group/Bay_Grove_Residences/image_1.jpg",
            "Images/Nakheel_Group/Bay_Grove_Residences/image_2.jpg",
            "Images/Nakheel_Group/Bay_Grove_Residences/image_3.webp",
            "Images/Nakheel_Group/Bay_Grove_Residences/image_4.webp",
          ],
        },
        {
          id: "palm-jebel-ali",
          name: "بالم جبل علي",
          location: "جبل علي",
          type: "فيلات ومنازل ساحلية",
          description: "جزيرة فاخرة مستقبلية تتميز بتصميم مبتكر ومنازل بإطلالات بحرية مباشرة.",
          price: "تبدأ من 18 مليون درهم",
          features: ["منازل بإطلالات بحرية", "تصميم معماري مستقبلي", "شواطئ خاصة"],
          images: [
            "Images/Nakheel_Group/Palm_Jebel_Ali/image_1.png",
            "Images/Nakheel_Group/Palm_Jebel_Ali/image_2.png",
            "Images/Nakheel_Group/Palm_Jebel_Ali/image_3.webp",
            "Images/Nakheel_Group/Palm_Jebel_Ali/image_4.jpg",
          ],
        },
        {
          id: "dubai-islands",
          name: "جزر دبي",
          location: "شمال دبي",
          description: "مجموعة من خمس جزر تشكل وجهة سياحية وسكنية متكاملة مع شواطئ ومنتجعات ومرافق ترفيهية.",
          features: ["شواطئ عامة وخاصة", "منتجعات وفنادق", "ملاعب غولف"],
          images: [
            "Images/Nakheel_Group/District_One/image_1.jpg",
            "Images/Nakheel_Group/District_One/image_2.jpg",
            "Images/Nakheel_Group/District_One/image_3.jpg",
            "Images/Nakheel_Group/District_One/image_4.jpg",
          ],
        },
        {
          id: "bay-villas",
          name: "باي فيلاز",
          location: "جزيرة B – جزر دبي",
          type: "فيلات فاخرة",
          description: "حياة ساحلية راقية في قلب جزر دبي، تجمع بين الحدائق الخاصة والإطلالات المائية الخلابة.",
          price: "من 10 ملايين درهم فأكثر",
          features: ["شواطئ خاصة", "مسابح", "ملاعب رياضية"],
          images: [
            "Images/Nakheel_Group/Bay_Villas/image_1.jpg",
            "Images/Nakheel_Group/Bay_Villas/image_3.webp",
            "Images/Nakheel_Group/Bay_Villas/image_4.jpg",
          ],
        },
        {
          id: "nakheel-mall-residences",
          name: "نخيل مول رزيدنسز",
          location: "نخلة جميرا",
          description: "برج سكني فاخر متصل مباشرة بنخيل مول، يوفر شققًا عصرية مع إطلالات رائعة وسهولة الوصول للتسوق.",
          features: ["متصل بنخيل مول", "إطلالات بانورامية", "حوض سباحة على السطح"],
          images: [
            "Images/Nakheel_Group/Como_Residences/image_1.jpg",
            "Images/Nakheel_Group/Como_Residences/image_2.jpg",
            "Images/Nakheel_Group/Como_Residences/image_3.jpg",
          ],
        },
      ],
    },
    {
      id: "damac",
      name: "داماك العقارية",
      logoUrl: "https://www.damacproperties.com/images/damac-logo-white.svg",
      projects: [
        {
          id: "damac-hills",
          name: "داماك هيلز",
          location: "دبي لاند",
          type: "فيلات وتاون هاوس وشقق",
          description: "مجتمع غولفي فاخر حول ملعب بطولة، يتميز بالمساحات الخضراء ونادي ترامب المرموق.",
          price: "تبدأ من 1.2 مليون درهم",
          features: ["نادي غولف ترامب", "مناظر خضراء 40%", "مرافق رياضية متكاملة"],
          images: [
            "Images/DAMAC_Properties/DAMAC_Hills/image_1.jpg",
            "Images/DAMAC_Properties/DAMAC_Hills/image_2.jpg",
            "Images/DAMAC_Properties/DAMAC_Hills/image_4.jpg",
            "Images/DAMAC_Properties/DAMAC_Hills/image_5.jpg",
          ],
        },
        {
          id: "damac-lagoons",
          name: "داماك لاجونز",
          location: "قرب داماك هيلز",
          description: "مجمع سكني مستوحى من مدن البحر الأبيض المتوسط، يتميز ببحيرات صناعية وشواطئ رملية.",
          features: ["بحيرات كريستالية", "أنشطة مائية", "تصاميم متوسطية"],
          images: [
            "Images/DAMAC_Properties/DAMAC_Islands/image_2.jpg",
            "Images/DAMAC_Properties/DAMAC_Islands/image_4.webp",
            "Images/DAMAC_Properties/DAMAC_Islands/image_5.jpg",
            "Images/DAMAC_Properties/DAMAC_Islands/image_2.jpg",
          ],
        },
        {
          id: "damac-bay-by-cavalli",
          name: "داماك باي كافالي",
          location: "دبي هاربر",
          type: "شقق فاخرة",
          description: "تصميم كافالي الأيقوني مع شاطئ خاص ومسابح إنفينيتي وإطلالات بحرية ساحرة.",
          price: "تبدأ من 2.45 مليون درهم",
          features: ["شاطئ خاص", "تصميم كافالي", "مسبح إنفينيتي بانورامي"],
          images: [
            "Images/DAMAC_Properties/DAMAC_Bay_2_by_Cavalli/image_1.jpg",
            "Images/DAMAC_Properties/DAMAC_Bay_2_by_Cavalli/image_2.webp",
            "Images/DAMAC_Properties/DAMAC_Bay_2_by_Cavalli/image_4.jpg",
            "Images/DAMAC_Properties/DAMAC_Bay_2_by_Cavalli/image_5.jpg",
          ],
        },
        {
          id: "damac-hills-2",
          name: "داماك هيلز 2",
          location: "جنوب دبي",
          description: "مجتمع متكامل يركز على الحياة النشطة مع مرافق رياضية وترفيهية فريدة مثل مدينة مائية وملعب كريكيت.",
          features: ["مدينة مائية", "ملاعب رياضية متنوعة", "حدائق ومساحات خضراء"],
          images: [
            "Images/DAMAC_Properties/DAMAC_Hills/image_1.jpg",
            "Images/DAMAC_Properties/DAMAC_Hills/image_2.jpg",
            "Images/DAMAC_Properties/DAMAC_Hills/image_4.jpg",
            "Images/DAMAC_Properties/DAMAC_Hills/image_5.jpg",
          ],
        },
        {
          id: "aykon-city",
          name: "أيكون سيتي",
          location: "شارع الشيخ زايد",
          description: "مجمع أبراج فاخر على شارع الشيخ زايد، يوفر شققًا فندقية وسكنية بإطلالات على قناة دبي المائية.",
          features: ["موقع مركزي على شارع الشيخ زايد", "إطلالات على القناة المائية", "مرافق فاخرة"],
          images: [
            "Images/DAMAC_Properties/DAMAC_Seacrest/project_image_3.jpg",
            "Images/DAMAC_Properties/DAMAC_Seacrest/project_image_4.jpg",
            "Images/DAMAC_Properties/DAMAC_Seacrest/project_image_3.jpg",
            "Images/DAMAC_Properties/DAMAC_Seacrest/project_image_4.jpg",
          ],
        },
      ],
    },
    {
      id: "sobha",
      name: "صبحة ريلتي",
      logoUrl: "https://www.sobharealty.com/wp-content/themes/sobha/assets/images/logo-white.svg",
      projects: [
        {
          id: "sobha-one",
          name: "صبحة وان",
          location: "رأس الخور",
          type: "شقق ودوبلكس",
          description: "مزيج من الحياة العصرية والطبيعة الهادئة بإطلالات على برج خليفة والخور.",
          price: "من 1.5 مليون درهم",
          features: ["غولف 18 حفرة", "إطلالات بانورامية", "موقع مركزي"],
          images: [
            "Images/Sobha_Realty/Sobha_One/image_2.jpg",
            "Images/Sobha_Realty/Sobha_One/image_5.jpg",
            "Images/Sobha_Realty/Sobha_One/image_2.jpg",
            "Images/Sobha_Realty/Sobha_One/image_5.jpg",
          ],
        },
        {
          id: "sobha-hartland-ii",
          name: "هارتلاند II",
          location: "مدينة محمد بن راشد",
          description: "مجتمع فاخر يتميز بالبحيرات الزرقاء والمساحات الخضراء، ويقدم فللًا وشققًا بتصاميم راقية.",
          features: ["بحيرات زرقاء خاصة", "مساحات خضراء واسعة", "موقع في مدينة محمد بن راشد"],
          images: [
            "Images/Sobha_Realty/Sobha_Hartland/image_1.jpg",
            "Images/Sobha_Realty/Sobha_Hartland/image_2.jpg",
            "Images/Sobha_Realty/Sobha_Hartland/image_1.jpg",
            "Images/Sobha_Realty/Sobha_Hartland/image_2.jpg",
          ],
        },
        {
          id: "the-tranquil",
          name: "ذا ترانكويل",
          location: "صبحة سنترال",
          type: "شقق",
          description: "مشروع حضري هادئ يقدّم تجربة معيشة أنيقة ومتوازنة في قلب المدينة.",
          price: "تبدأ من 1.43 مليون درهم",
          features: ["حدائق حضرية", "سينما خارجية", "مسبح ترفيهي"],
          images: [
            "Images/Sobha_Realty/The_Tranquil/project_image_4.jpg",
            "Images/Sobha_Realty/The_Tranquil/project_image_5.webp",
            "Images/Sobha_Realty/The_Tranquil/project_image_4.jpg",
            "Images/Sobha_Realty/The_Tranquil/project_image_5.webp",
          ],
        },
        {
          id: "pearlside-marina-residences",
          name: "بيرلسايد مارينا ريزيدنس",
          location: "صُبحا سنترال",
          description: "مجمع سكني فاخر يطل على المارينا مع مرافق فاخرة وإطلالات بحرية.",
          features: ["إطلالات بحرية", "مرافق فاخرة", "تصميم حديث"],
          images: [
            "Images/Sobha_Realty/Pearlside_Marina_Residences/project_image_2.webp",
            "Images/Sobha_Realty/Pearlside_Marina_Residences/project_image_3.webp",
            "Images/Sobha_Realty/Pearlside_Marina_Residences/project_image_5.webp",
            "Images/Sobha_Realty/Pearlside_Marina_Residences/project_image_6.webp",
          ],
        },
      ],
    },
  ];

  developers = signal<Developer[]>(this.developersData);

  getFeaturedProject(): Project {
    // Featuring Dubai Creek Harbour from Emaar
    const emaar = this.developersData.find(d => d.id === 'emaar');
    const creekHarbour = emaar?.projects.find(p => p.id === 'dubai-creek-harbour');
    return creekHarbour || this.developersData[0].projects[0];
  }
}