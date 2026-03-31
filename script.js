     const products = [
    // Football Products (5)
    { id: 1, name: "KIPSTA", brand: "KIPSTA", price: 499, mrp: 2500, offer: 20, category: "football", subcategory: "balls", img: "assetsball/Kipsta1.jpeg", images: ["assetsball/Kipsta1.jpeg", "assetsball/Kipsta2.jpeg", "assetsball/Kipsta3.jpeg", "assetsball/Kipsta4.jpeg"], description: "We've designed and developed the Training Ball for young footballers who have just joined a club or who play occasionally." },
    { id: 2, name: "Dominator Studs", brand: "NIVIA", price: 2999, mrp: 2999, category: "football", subcategory: "shoes", img: "assetsshoes/Kipsta2.jpeg", images: ["assetsshoes/Kipsta2.jpeg", "assetsshoes/Kipsta1.jpeg", "assetsshoes/Kipsta3.jpeg", "assetsshoes/Kipsta4.jpeg"], description: "Our football product design team has created flexible Agility 100 boots for playing on dry pitches once a week." },
    { id: 7, name: "Football Ball Match F550 White Red", brand: "DECATHLON", price: 2000, mrp: 2000, category: "football", subcategory: "balls", img: "assetsball/F5501.jpg", images: ["assetsball/F5501.jpg", "assetsball/F5502.jpg", "assetsball/F5503.jpg", "assetsball/F5504.jpg"], description: "The F550 hybrid has been approved by FIFA for your training sessions and matches. We've designed it to give the perfect balance between durability and feel" },
    { id: 8, name: "Truf TF Orange", brand: "DECATHLON", price: 1049, mrp: 3499, offer:30, category: "football", subcategory: "shoes", img: "assetsshoes/vrlt.jpeg", images: ["assetsshoes/vrlt.jpeg", "assetsshoes/vrlt1.jpeg", "assetsshoes/vrlt2.jpeg", "assetsshoes/vrlt3.jpeg"], description: "Our team of football fanatics has designed these football boots for young players playing on hard pitches." },
    { id: 9, name: "Club Ball", brand: "DECATHLON", price: 999, mrp:999, category: "football", subcategory: "balls", img: "assetsball/Club1.jpg", images: ["assetsball/Club1.jpg", "assetsball/Club2.jpg", "assetsball/Club3.jpg", "assetsball/Club4.jpg"], description: "FIFA-approved, the CLUB BALL RESIST combines comfort and excellent resistance thanks to its rubber design, ideal for clubs and competitions." },

    // Badminton Products (5)
    { id: 3, name: "PERFLY Badminton adult racket br lite 930 royal", brand: "PERFLY", price: 1850, mrp: 1850, category: "badminton", subcategory: "rackets", img: "racket/Perfly1.jpg", images: ["racket/Perfly1.jpg", "racket/Perfly2.jpg", "racket/Perfly3.jpg", "racket/Perfly4.jpg"], description: "The expert player looking for a racket that combines power and maneuverability!" },
    { id: 6, name: "KUIKMA FEATHER SHUTTLECOCK ", brand: "KUIKMA", price: 1200, mrp: 1200,category: "badminton", subcategory: "shuttlecocks", img: "cocks/cock1.jpg", images: ["cocks/cock1.jpg", "cocks/cock2.jpg", "cocks/cock3.jpg", "cocks/cock4.jpg"], description: "Beginner badminton players looking for comfort at impact !" },
    { id: 10, name: "KUIKMA 190 GREEN", brand: "KUIKMA", price: 1320, mrp: 2200, offer: 60, category: "badminton", subcategory: "rackets", img: "racket/Kuikma1.jpg", images: ["racket/Kuikma1.jpg", "racket/Kuikma2.jpg", "racket/Kuikma3.jpg", "racket/Kuikma4.jpg"], description: "Designed for beginner badminton player who looking for a tolerant racket with power." },
    { id: 11, name: "DECATHLON Multisport Badminton Net", brand: "DECATHLON", price: 799, mrp: 1599, offer:50, category: "badminton", subcategory: "nets", img: "Bnet/Bnet1.jpg", images: ["Bnet/Bnet1.jpg", "Bnet/Bnet2.jpg", "Bnet/Bnet3.avif", "Bnet/Bnet4.avif"], description: "Outdoor badminton net which is modular to practice multi racket sports - badminton, tennis, pickleball" },
    { id: 12, name: "Badminton Grip (Pack)", brand: "NIVIA", price: 500, mrp: 500, category: "badminton", subcategory: "grips", img: "assets/Shuttlecocks(12pk).jpg", images: ["assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg", "assets/Shuttlecocks(12pk).jpg"], description: "Comfortable grip tape pack for improved racket handling and reduced slipping during intense matches." },

    // Additional Shoe Products (10)
    { id: 16, name: "KALENJI", brand: "KALENJI", price: 2599, mrp: 2599, category: "football", subcategory: "shoes", img: "assetsshoes/Kalenji1.jpeg", images: ["assetsshoes/Kalenji1.jpeg", "assetsshoes/Kalenji2.jpeg", "assetsshoes/Kalenji3.jpeg", "assetsshoes/Kalenji4.jpeg"], description: "Our design teams developed these lightweight men's running shoes with cushioning for running up to 10 km per week." },
    { id: 17, name: "Vector X ", brand: "NIVIA", price: 3199, mrp: 3199, offer:20 , category: "football", subcategory: "shoes", img: "assetsshoes/vector1.jpg", images: ["assetsshoes/vector1.jpg", "assetsshoes/vector2.jpg", "assetsshoes/vector3.jpg", "assetsshoes/vector4.jpg"], description: "Fire Soccer Football Shoes Studs with Synthetic Leather Fully Embossed Upper Sports Footwear|Comfortable Lightweight|TPU Sole Double Colour Premoulded Heel Shoe for Adult, Men & Boys" },
    { id: 18, name: "Vector X 1", brand: "NIVIA", price: 2799, mrp: 3500, category: "football", subcategory: "shoes", img: "assetsshoes/vectorx1.jpg", images: ["assetsshoes/vectorx1.jpg", "assetsshoes/vectorx2.jpg", "assetsshoes/vectorx3.jpg", "assetsshoes/vectorx4.jpg"], description: "Lightweight cleats engineered for maximum speed and comfort." },
    { id: 19, name: "NIVIA", brand: "NIVIA", price: 2900, mrp: 2900, category: "football", subcategory: "shoes", img: "assetsshoes/Nivia1.jpg", images: ["assetsshoes/Nivia1.jpg", "assetsshoes/Nivia2.jpg", "assetsshoes/Nivia3.jpg", "assetsshoes/Nivia4.jpg"], description: "Nivia Coplar Football Shoes / Studs delivers enhanced grip and stability while you enjoy your favorite sport. You can use these studs for your daily practice sessions. Upper is made of PVC Synthetic leather. They have a sole made from TPU material for enhanced durability." },
    { id: 21, name: "KIPSTA Kids Football Shoes", brand: "KIPSTA", price: 1899, mrp: 2400, category: "football", subcategory: "shoes", img: "assetsshoes/Kids1.jpg", images: ["assetsshoes/Kids1.jpg", "assetsshoes/Kids2.jpg", "assetsshoes/Kids3.jpg", "assetsshoes/Kids4.jpg"], description: "Our team of football fanatics has designed these football boots for young players playing on artificial pitches." },
    { id: 22, name: "KIPSTA Mens Football Shoes Essential", brand: "KIPSTA", price: 2499, mrp: 3100, offer: 20, category: "football", subcategory: "shoes", img: "assetsshoes/MensFootball1.jpg", images: ["assetsshoes/MensFootball1.jpg", "assetsshoes/MensFootball2.jpg", "assetsshoes/MensFootball3.jpg", "assetsshoes/MensFootball4.jpg"], description: "Our team of football fanatics has designed these Essential 100+ MG/AG football boots for regular players for use on synthetic pitches." },
    { id: 23, name: "FEROC Football Shoes", brand: "FEROC", price: 3299, mrp: 4100, offer: 20, category: "football", subcategory: "shoes", img: "assetsshoes/FEROC1.JPG", images: ["assetsshoes/FEROC1.jpg", "assetsshoes/FEROC2.jpg", "assetsshoes/FEROC3.jpg", "assetsshoes/FEROC4.jpg"], description: "Step onto the field with confidence in these striking FEROC WILD FIRE football shoes. Designed for optimal performance" },
    { id: 24, name: "KIPSTA Mens Football ShoesnViralto", brand: "KIPSTA", price: 1999, mrp: 2500, category: "football", subcategory: "shoes", img: "assetsshoes/ShoesnViralto1.jpg", images: ["assetsshoes/ShoesnViralto1.jpg", "assetsshoes/ShoesnViralto2.jpg", "assetsshoes/ShoesnViralto3.jpg", "assetsshoes/ShoesnViralto4.jpg"], description: "Our team of football fanatics has designed these Viralto I MG/AG football boots for regular players for use on synthetic pitches." },
    { id: 25, name: "KIPSTA Turf CLR Speed", brand: "KIPSTA", price: 3599, mrp: 4500, offer: 20,category: "football", subcategory: "shoes", img: "assetsshoes/Turf1.jpg", images: ["assetsshoes/Turf1.jpg", "assetsshoes/Turf2.jpg", "assetsshoes/Turf3.jpg", "assetsshoes/Turf4.jpg"], description: "Our football product design team has created these boots to run faster on hard pitches over 3 times a week." },

    // Accessories Products (5)
    { id: 4, name: "BLEND DUFFLE BAG", brand: "NIVIA", price: 1100, mrp: 1100, category: "accessories", subcategory: "bags", img: "assets/Blenddufflebag.jpg", images: ["assets/Blenddufflebag.jpg", "assets/blend2.jpg.jpeg", "assets/blend3.jpg.jpeg", "assets/blend4.jpg.jpeg"], description: "Whether you’re headed to the turf, track, or a weekend break—NIVIA BLEND DUFFLE BAGpacks just enough without holding you back. With a spacious main compartment, ventilated shoe zone, and mesh flap storage, this 20L dynamo keeps your essentials in check and your energy focused on the next move." },
    { id: 5, name: "SOLO TRAINING BAG", brand: "NIVIA", price: 750, mrp: 750, category: "accessories", subcategory: "bags", img: "assets/Solobag1.jpeg", images: ["assets/Solobag1.jpeg", "assets/Solobag2.jpeg", "assets/Solobag3.jpeg", "assets/Solobag4.jpeg"], description: "Stay ready for anything with the NIVIA SOLO – the ultimate sports bag for athletes on the move. Designed for gym, training, or daily hustle, it features dual carry options (backpack & crossbody), a dedicated shoe compartment, and ventilated space for sweaty gear. Compact yet spacious, this athletic bag offers maximum functionality with minimal bulk." },
    { id: 13, name: "Sports Water Bottle", brand: "NIVIA", price: 400, mrp: 400, category: "accessories", subcategory: "bottles", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Insulated water bottle to keep drinks cool during workouts and maintain hydration." },
    { id: 14, name: "DRIFT DUFFLE BAG", brand: "NIVIA", price: 1400, mrp: 1400, category: "accessories", subcategory: "bags", img: "assets/driftbag1.jpg.jpeg", images: ["assets/driftbag1.jpg.jpeg", "assets/driftbag.jpg.jpeg", "assets/driftbag3.jpg.jpeg"], description: "Whether it's the gym floor, weekend turf match, or your commute—NIVIA DRIFT is your compact powerhouse. Designed to carry just enough with none of the excess, it’s fitted with smart compartments and a ventilated shoe zone to keep your rhythm uninterrupted and your gear fresh." },
    { id: 15, name: "Sports Towel", brand: "NIVIA", price: 450, mrp: 450, category: "accessories", subcategory: "towels", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Quick-dry sports towel for wiping sweat and maintaining hygiene during training sessions." },

    // Cricket Products (5)
    { id: 28, name: "Jaspo SLOG Plastic Tennis Cricket Bat ", brand: "JASPO", price: 2999, mrp: 3700, offer: 20, category: "cricket", subcategory: "bats", img: "cricketbat/bats1.jpg", images: ["cricketbat/bats1.jpg", "cricketbat/bats2.jpg", "cricketbat/bats3.jpg", "cricketbat/bats4.jpg"], description: "Premium English willow cricket bat for professional players." },
    { id: 29, name: "SLOVIC Leather Ball for Cricket", brand: "SLOVIC", price: 750, mrp: 750, category: "cricket", subcategory: "balls", img: "cricketball/ball1.jpg", images: ["cricketball/ball1.jpg", "cricketball/ball2.jpg", "cricketball/ball3.jpg", "cricketball/ball4.jpg"], description: "High-quality leather cricket ball for matches and practice." },
    { id: 30, name: "WHITEDOT SPORTS Cricket Batting Pads", brand: "WHITEDOT SPORTS", price: 1900, mrp: 1900, category: "cricket", subcategory: "pads", img: "cricketpads/pads1.jpg", images: ["cricketpads/pads2.jpg", "cricketpads/pads3.jpg", "cricketpads/pads4.jpg", "cricketpads/pads5.jpg"], description: "Protective cricket pads for batsman safety." },
    { id: 31, name: "WHITEDOT SPORTS Whitedot Batting Gloves", brand: "WHITEDOT SPORTS", price: 1100, mrp: 1100, category: "cricket", subcategory: "gloves", img: "cricketglove/glove1.jpg", images: ["cricketglove/glove1.jpg", "cricketglove/glove2.jpg", "cricketglove/glove3.jpg", "cricketglove/glove4.jpg"], description: "Comfortable cricket gloves for batting and fielding." },
    { id: 32, name: "Shrey Premium 3.0 Steel Cricket Helmet", brand: "SHREY", price: 2500, mrp: 2500, category: "cricket", subcategory: "helmets", img: "crickethelmet/helmet1.jpg", images: ["crickethelmet/helmet1.jpg", "crickethelmet/helmet2.jpg", "crickethelmet/helmet3.jpg", "crickethelmet/helmet4.jpg"], description: "Designed for your first rides." },

    // Golf Products (5)
    { id: 33, name: "INESIS 100", brand: "INESIS", price: 2480, mrp: 6200, offer: 20, category: "golf", subcategory: "clubs", img: "clubs/clubs1.jpg", images: ["clubs/clubs2.jpg", "clubs/clubs3.jpg", "clubs/clubs4.jpg", "clubs/clubs5.jpg"], description: "The half set 100 is specially designed for beginner golfers (30+ handicap)." },
    { id: 34, name: "Golf Ball Soft 500 x12 White", brand: "DECATHLON", price: 1600, mrp: 1600, category: "golf", subcategory: "balls", img: "golfballs/balls1.jpg", images: ["golfballs/balls2.jpg", "golfballs/balls3.jpg", "golfballs/balls4.jpg", "golfballs/balls5.jpg"], description: "We designed this Golf ball for intermediate golfers (handicap 15 to 30) looking for a ball that offers a very soft feel." },
    { id: 35, name: "Golf trolley bag - INESIS khaki cart", brand: "INESIS", price: 1290, mrp: 4300, offer: 30, category: "golf", subcategory: "bags", img: "golfbags/golf1.jpg", images: ["golfbags/golf2.jpg", "golfbags/golf3.jpg", "golfbags/golf4.jpg", "golfbags/golf5.jpg"], description: "This bag lets you carry your golf equipment on a trolley or a golf buggy thanks to its clever strap tunnel." },
    { id: 36, name: "Men Golf Resistance Glove", brand: "DECATHLON", price: 900, mrp: 900, category: "golf", subcategory: "gloves", img: "golfglove/glove1.jpg", images: ["golfglove/glove2.jpg", "golfglove/glove3.jpg", "golfglove/glove4.jpg", "golfglove/glove5.jpg"], description: "Our team developed this comfortable, durable glove for your first swings. It is worn on the right hand if you are left-handed. It provides a good grip." },
    { id: 37, name: "Men's golf waterproof shoes - MW 500", brand: "INESIS", price: 1480, mrp: 3700, offer: 40, category: "golf", subcategory: "shoes", img: "golfshoes/shoes1.jpg", images: ["golfshoes/shoes2.jpg", "golfshoes/shoes3.jpg", "golfshoes/shoes4.jpg", "golfshoes/shoes5.jpg"], description: "Designed by our INESIS teams, these shoes let you play golf comfortably in temperatures between 10°C and 20°C." },

    // Hockey Products (5)
    { id: 38, name: "ALFA AX-99 Composite Field Hockey Stick", brand: "ALFA", price: 1240, mrp: 3100, offer: 40, category: "hockey", subcategory: "sticks", img: "hockeystick/stick1.jpg", images: ["hockeystick/stick1.jpg", "hockeystick/stick2.jpg", "hockeystick/stick3.jpg", "hockeystick/stick4.jpg"], description: "Lightweight composite hockey stick for precision." },
    { id: 39, name: "Hockey Ball", brand: "NIVIA", price: 500, mrp: 500, category: "hockey", subcategory: "balls", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Durable hockey ball for field hockey." },
    { id: 40, name: "Hockey Shin Pads", brand: "NIVIA", price: 1199, mrp: 1500, category: "hockey", subcategory: "pads", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Protective shin pads for hockey players." },
    { id: 41, name: "Hockey Gloves", brand: "NIVIA", price: 1200, mrp: 1200, category: "hockey", subcategory: "gloves", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Padded hockey gloves for hand protection." },
    { id: 42, name: "Hockey Helmet", brand: "NIVIA", price: 2200, mrp: 2200, category: "hockey", subcategory: "helmets", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Safety hockey helmet with face guard." },

    // Volleyball Products (4)
    { id: 43, name: "Volleyball VB100 - Blue/Yellow", brand: "DECATHLON", price: 1100, mrp: 1100, category: "volleyball", subcategory: "balls", img: "volleyball/ball1.jpg", images: ["volleyball/ball2.jpg", "volleyball/ball3.jpg", "volleyball/ball4.jpg", "volleyball/ball5.jpg"], description: "Fun for your first games." },
    { id: 44, name: "Volleyball Net V900nMetal Cablen9.5m x 1m", brand: "DECATHLON", price: 2500, mrp: 2500, category: "volleyball", subcategory: "nets", img: "volleyballnet/net1.jpg", images: ["volleyballnet/net1.jpg", "volleyballnet/net2 .jpg", "volleyballnet/net3.jpg", "volleyballnet/net4.jpg"], description: "Our volleyball design teams created this net to meet official standards and requirements. It's perfect for your volleyball matches and training sessions." },
    { id: 45, name: "Knee Protector or Supporter Cap", brand: "DECATHLON", price: 750, mrp: 750, category: "volleyball", subcategory: "knee-pads", img: "volleyballneepads/kneepad1.jpg", images: ["volleyballneepads/kneepad1.jpg", "volleyballneepads/kneepad2.jpg", "volleyballneepads/kneepad3.jpg", "volleyballneepads/kneepad4.jpg"], description: "Our design teams developed this Mid 500 knee support to help you return to sport" },
    { id: 46, name: "Volleyball Shoes", brand: "NIVIA", price: 1240, mrp: 3100, offer: 40, category: "volleyball", subcategory: "shoes", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Cushioned volleyball shoes for court play." },

    // Cycling Products (10)
    { id: 47, name: "Mountain Bike Rockrider ST30 White ", brand: "ROCKRIDER", price: 15999, mrp: 20000, offer:20, category: "cycling", subcategory: "bikes", img: "cycling/bikes1.jpg", images: ["cycling/bikes2.jpg", "cycling/bikes3.jpg", "cycling/bikes4.jpg", "cycling/bikes5.jpg"], description: "The Rockrider ST30 Cycle is designed for leisure cycling in urban conditions and on off-road trails." },
    { id: 54, name: "Mountain Bike Rockrider XC100", brand: "ROCKRIDER", price: 16000, mrp: 16000, category: "cycling", subcategory: "bikes", img: "cycling/bikes11.jpg", images: ["cycling/bikes12.jpg", "cycling/bikes13.jpg", "cycling/bikes14.jpg", "cycling/bikes15.jpg"], description: "An amazing XC bike for entrance to a big world of cross-country competition!" },
    { id: 55, name: "Mountain Bike Rockrider ST540", brand: "ROCKRIDER", price: 24000, mrp: 24000, offer: 20, category: "cycling", subcategory: "bikes", img: "cycling/bikes21.jpg", images: ["cycling/bikes22.jpg", "cycling/bikes23.jpg", "cycling/bikes24.jpg", "cycling/bikes25.jpg"], description: "This 27.5 mountain bike is designed for your mountain bike rides" },
    { id: 56, name: "Mountain Bike Rockrider EXPL40", brand: "ROCKRIDER", price: 25999, mrp: 32000, offer: 80, category: "cycling", subcategory: "bikes", img: "cycling/bikes31.jpg", images: ["cycling/bikes32.jpg", "cycling/bikes33.jpg", "cycling/bikes34.jpg", "cycling/bikes35.jpg"], description: "Purpose-built for recreational cycling on mixed terrains, from city streets to off-road paths." },
    { id: 57, name: "MTB ROCKRIDER EXPL30 ", brand: "ROCKRIDER", price: 10000, mrp: 10000, category: "cycling", subcategory: "bikes", img: "cycling/bikes41.jpg", images: ["cycling/bikes42.jpg", "cycling/bikes43.jpg", "cycling/bike44.jpg", "cycling/bike45.jpg"], description: "Purpose-built for recreational cycling on mixed terrains, from city streets to off-road paths." },
    { id: 58, name: "Mountain Bike Rockrider EXPL40", brand: "ROCKRIDER", price: 19000, mrp: 19000, category: "cycling", subcategory: "bikes", img: "cycling/bikes51.jpg", images: ["cycling/bikes52.jpg", "cycling/bikes53.jpg", "cycling/bikes54.jpg", "cycling/bikes55.jpg"], description: "Purpose-built for recreational cycling on mixed terrains, from city streets to off-road paths." },
    { id: 48, name: "Mountain Bike Helmet EXPL 50 - Black", brand: "DECATHLON", price: 19000, mrp: 19000,category: "cycling", subcategory: "helmets", img: "cyclehelmet/helmet1.jpg", images: ["cyclehelmet/helmet2.jpg", "cyclehelmet/helmet3.jpg", "cyclehelmet/helmet4.jpg", "cyclehelmet/helmet5.jpg"], description: "Designed for your first rides." },
    { id: 49, name: "500 Comfort Mountain Bike Gloves-Red", brand: "DECATHLON", price: 600, mrp: 600, offer: 20, category: "cycling", subcategory: "gloves", img: "cycleglove/glove1.jpg", images: ["cycleglove/glove2.jpg", "cycleglove/glove3.jpg", "cycleglove/glove4.jpg", "cycleglove/glove5.jpg"], description: "Designed for mountain bike rides in warm weather lasting up to 4 hours." },
    { id: 50, name: "Road Cycling Shoes NCR Air - Grey", brand: "DECATHLON", price: 2220, mrp: 3700, offer: 60, category: "cycling", subcategory: "shoes", img: "cycleshoes/shoes1.jpg", images: ["cycleshoes/shoes2.jpg", "cycleshoes/shoes3.jpg", "cycleshoes/shoes4.jpg", "cycleshoes/shoes5.jpg"], description: "The NCR Air is designed for maximum enjoyment, performance and comfort on hotter days." },
    { id: 51, name: "Rajasthan Cycling Jersey and Bib Shorts", brand: "DECATHLON", price: 1600, mrp: 1600, category: "cycling", subcategory: "jerseys", img: "cyclejersey/jersey1.jpg", images: ["cyclejersey/jersey1.jpg", "cyclejersey/jersey2.jpg", "cyclejersey/jersey3.jpg", "cyclejersey/jersey4.jpg"], description: "Breathable cycling jersey for long rides." },

    // Games Products (2 sample)
    { id: 52, name: "Chess Set", brand: "NIVIA", price: 600, mrp: 600, category: "games", subcategory: "board-games", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Classic wooden chess set for strategic gameplay." },
    { id: 53, name: "Table Tennis Set", brand: "NIVIA", price: 1000, mrp: 1000, category: "games", subcategory: "table-games", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Complete table tennis set with paddles and balls for indoor fun." },

    // Nike Products
    { id: 1001, name: "Men's Air Max Invigor Print Running Shoes", brand: "NIKE", price: 8160, mrp: 12000, offer: 68, category: "games", subcategory: "shoes", img: "assetsshoes/nike1.jpg", images: ["assetsshoes/nike1.jpg", "assetsshoes/nike2.jpg", "assetsshoes/nike3.jpg", "assetsshoes/nike4.jpg"], description: "Designed for casual wear for sports and street style, the NIKE is always fun to wear. Upgrade in style with a wide range of the world's leading and most loved sports brand, NIKE." },
    { id: 1002, name: "Nike Men's Run Diffie Shoes", brand: "NIKE", price: 1999, mrp: 2500, category: "games", subcategory: "shoes", img: "assetsshoes/nike12.jpg", images: ["assetsshoes/nike12.jpg", "assetsshoes/nike13.jpg", "assetsshoes/nike11.jpg", "assetsshoes/nike14.jpg"], description: "Ride the Nike Run Defy men's road running shoes in the new Nike Defy according to your own rules. Foam midsole, airtight upper, and reliable traction combine to create a shoe that's running for all lengths and speeds. The mesh on the top keeps the air moving." },
    { id: 1003, name: "Nike Men's Air Max Alpha Trainer 5 Training Shoes", brand: "NIKE", price: 7999, mrp: 10000, offer: 65, category: "games", subcategory: "shoes", img: "assetsshoes/nike21.jpg", images: ["assetsshoes/nike21.jpg", "assetsshoes/nike22.jpg", "assetsshoes/nike23.jpg", "assetsshoes/nike24.jpg"], description: "Designed for casual wear for sports and street style, the NIKE is always fun to wear. Upgrade in style with a wide range of the world's leading and most loved sports brand, NIKE." },
    { id: 1004, name: "Nike Men's Regular Court Dri-FIT T-Shirt", brand: "NIKE", price: 1000, mrp: 2000, offer: 50, category: "games", subcategory: "clothing", img: "shirt/nike1.jpg", images: ["shirt/nike1.jpg", "shirt/nike2.jpg", "shirt/nike3.jpg", "shirt/nike4.jpg"], description: "AS M NKCT DF POLO SOLID is a stylish and versatile polo shirt designed for comfort and functionality. Made from high-quality, moisture-absorbing fabric, it guarantees breathability and keeps you cool during active wear." },
    { id: 1005, name: "Nike Pro Men's Workout Tights", brand: "NIKE", price: 2499, mrp: 3200, offer: 22, category: "games", subcategory: "clothing", img: "leggings/nike1.jpg", images: ["leggings/nike1.jpg", "leggings/nike2.jpg", "leggings/nike3.jpg", "leggings/nike4.jpg"], description: "The Nike Pro collection provides optimal performance regardless of your fitness level with peace of mind. Nike Dri-FIT technology keeps sweat away from the skin to allow for faster evaporation." },
    { id: 1006, name: "Nike NK BRSLA M DUFF ", brand: "NIKE", price: 2500, mrp: 2500, category: "games", subcategory: "accessories", img: "bags/nike1.jpg", images: ["bags/nike1.jpg", "bags/nike2.jpg", "bags/nike3.jpg", "bags/nike4.jpg"], description: "Designed for casual wear for sports and street style, the NIKE is always fun to wear. Upgrade in style with a wide range of the world's leading and most loved sports brand, NIKE." },
    { id: 1007, name: "NIKE J SHIN GUARD (Medium)", brand: "NIKE", price: 1200, mrp: 1200, category: "games", subcategory: "accessories", img: "Shinguards/nike1.jpg", images: ["Shinguards/nike1.jpg", "Shinguards/nike1.jpg", "Shinguards/nike1.jpg", "Shinguards/nike1.jpg"], description: "Lightweight Nike Shin Guards provide protection and comfort during play." },

    // Adidas Products
    { id: 1008, name: "Adidas Men's FluidGlow M Sneaker", brand: "ADIDAS", price: 9999, mrp: 13000, offer: 23, category: "games", subcategory: "shoes", img: "assetsshoes/adidas1.jpg", images: ["assetsshoes/adidas1.jpg", "assetsshoes/adidas2.jpg", "assetsshoes/adidas3.jpg", "assetsshoes/adidas4.jpg"], description: "The Adidas Ultraboost 22 delivers incredible energy return with responsive BOOST cushioning." },
    { id: 1009, name: "adidas unisex shoes | Predator League", brand: "ADIDAS", price: 8999, mrp: 11000, offer: 18, category: "games", subcategory: "shoes", img: "assetsshoes/adidas11.jpg", images: ["assetsshoes/adidas11.jpg", "assetsshoes/adidas12.jpg", "assetsshoes/adidas13.jpg", "assetsshoes/adidas14.jpg"], description: "Premium Performance: Engineered for agility and control, these football shoes are designed to deliver high-level performance on hard ground and artificial grass ground" },
    { id: 1010, name: "Adidas Men's Zap-Fast Running Shoes", brand: "ADIDAS", price: 8499, mrp: 10500, offer: 19, category: "games", subcategory: "shoes", img: "assetsshoes/adidas21.jpg", images: ["assetsshoes/adidas21.jpg", "assetsshoes/adidas22.jpg", "assetsshoes/adidas23.jpg", "assetsshoes/adidas24.jpg"], description: "The Adidas X Speedportal is designed for explosive speed on the field." },
    { id: 1011, name: "adidas Men T-Shirt", brand: "ADIDAS", price: 1299, mrp: 1800, offer: 28, category: "games", subcategory: "clothing", img: "shirt/adidas1.jpg", images: ["shirt/adidas1.jpg", "shirt/adidas2.jpg", "shirt/adidas3.jpg", "shirt/adidas4.jpg"], description: "Experience the blend of form and function with the men's Train Essentials Camo Graphic Logo T-shirt. " },
    { id: 1012, name: "adidas Men Track Pants", brand: "ADIDAS", price: 2799, mrp: 3500, offer: 20, category: "games", subcategory: "clothing", img: "leggings/adidas1.jpg", images: ["leggings/adidas1.jpg", "leggings/adidas2.jpg", "leggings/adidas3.jpg", "leggings/adidas4.jpg"], description: "Engineered for moments of sweat, designed to move. Adidas Pants Dress up with your favorite sneakers and casual tees for a laid-back, athletic-inspired look, or stylish tops and accessories for a more elevated ensemble. Whether you're working, visiting friends, or relaxing at home, Adidas Pants seamlessly transition from the gym to the road with style." },
    { id: 1013, name: "adidas LINEAR Duffel Medium, Unisex Adult Sports Bag", brand: "ADIDAS", price: 2299, mrp: 2900, offer: 21, category: "games", subcategory: "accessories", img: "bags/adidas1.jpg", images: ["bags/adidas1.jpg", "bags/adidas2.jpg", "bags/adidas3.jpg", "bags/adidas4.jpg"], description: "Spacious Adidas Duffel Bag with multiple pockets for organization." },
    { id: 1014, name: "Adidas Unisex Ankle Length Cotton Socks Multicoloured Pack of 3", brand: "ADIDAS", price: 399, mrp: 500, offer: 20, category: "games", subcategory: "accessories", img: "Shinguards/adidas1.jpg", images: ["Shinguards/adidas1.jpg", "Shinguards/adidas2.jpg", "Shinguards/adidas3.jpg", "Shinguards/adidas4.jpg"], description: "Comfortable Adidas Ankle Socks with cushioned sole for added comfort." },

    // Puma Products
    { id: 1015, name: "Puma Unisex-Adult Rs-x Efekt", brand: "PUMA", price: 7499, mrp: 9500, offer: 21, category: "games", subcategory: "shoes", img: "assetsshoes/puma1.jpg", images: ["assetsshoes/puma1.jpg", "assetsshoes/puma2.jpg", "assetsshoes/puma3.jpg", "assetsshoes/puma4.jpg"], description: "Product Story: Our RS-X Games sneakers are a reincarnation of the 2018 classic. This futuristic-retro silhouette made waves and is here to make waves again, thanks to its futuristic design and blend of fresh materials. Description Low Boot Molded TPU Piece on Heel Synthetic Suede Ist, Vamp & Heel Overlays Textile Upper 0.0 Heel-to-Toe Drop Rubber Outsole Synthetic Leather PUMA Formstrip With Embroidered Lines" },
    { id: 1016, name: "Puma Men's Future Rider", brand: "PUMA", price: 5999, mrp: 8000, offer: 25, category: "games", subcategory: "shoes", img: "assetsshoes/puma11.jpg", images: ["assetsshoes/puma11.jpg", "assetsshoes/puma12.jpg", "assetsshoes/puma13.jpg", "assetsshoes/puma14.jpg"], description: "Product Story: Born in 1980, the fast rider started running from track to road. Now, we've upgraded the Fast Rider to the Future Rider, which features a slim Federbin outsole and our comfortable rider foam midsole. This play-on version has a nylon base with suede and synthetic overlays. Specifications: Nylon base with suede and synthetic overlay. Mesh Lining. EVA midsole. Rubber Outsole." },
    { id: 1017, name: "Puma Men 22 FH Rubber Cricket Shoe", brand: "PUMA", price: 6999, mrp: 9000, offer: 22, category: "games", subcategory: "shoes", img: "assetsshoes/puma21.jpg", images: ["assetsshoes/puma21.jpg", "assetsshoes/puma22.jpg", "assetsshoes/puma23.jpg", "assetsshoes/puma24.jpg"], description: "Product Story: Built to last many hours on the pitch, the FH Rubber 22 Cricket Shoes do not disappoint in terms of comfort and functionality." },
    { id: 1018, name: "Puma Men Cotton Regular Fit T Shirt", brand: "PUMA", price: 1199, mrp: 1600, offer: 25, category: "games", subcategory: "clothing", img: "shirt/puma1.jpg", images: ["shirt/puma1.jpg", "shirt/puma2.jpg", "shirt/puma3.jpg", "shirt/puma4.jpg"], description: "Keep your everyday wardrobe effortless and eco-conscious with the PUMA ESS Small Logo Tee for Men—a versatile staple designed for comfort, durability, and clean aesthetics. Whether you’re headed to the gym, meeting friends, or lounging at home, this T-shirt offers the perfect balance of style and simplicity. Made from 100% cotton with a 160 GSM single jersey construction, this tee provides a soft and breathable feel ideal for all-day wear." },
    { id: 1019, name: "PUMA Men Run Velocity Pants", brand: "PUMA", price: 2299, mrp: 3000, offer: 23, category: "games", subcategory: "clothing", img: "leggings/puma1.jpg", images: ["leggings/puma1.jpg", "leggings/puma2.jpg", "leggings/puma3.jpg", "leggings/puma4.jpg"], description: "Features and Benefits: Made from at least 90% recycled materials, DrySail: Performance technology designed to reduce body moisture while exercising and keep you free of sweat, Details: Regular fit, high rise, at knee length, ergonomic cutlines, PUMA branding details." },
    { id: 1020, name: "Puma, Unisex-Adult, Perverted 2 Backpack, Black", brand: "PUMA", price: 1799, mrp: 2300, offer: 22, category: "games", subcategory: "accessories", img: "bags/puma1.jpg", images: ["bags/puma1.jpg", "bags/puma2.jpg", "bags/puma3.jpg", "bags/puma4.jpg"], description: "Details: Material: Woven fabric for durability and comfort., Closure: Secure zip closure for easy access., Branding: Subtle PUMA logo details for the signature touch." },
    { id: 1021, name: "Puma Unisex Polyester Casual Cap", brand: "PUMA", price: 799, mrp: 1000, offer: 20, category: "games", subcategory: "accessories", img: "caps/puma1.jpg", images: ["caps/puma1.jpg", "caps/puma2.jpg", "caps/puma3.jpg", "caps/puma4.jpg"], description: "Puma Reflective Visor Cap" },

    // Reebok Products
    { id: 1022, name: "Reebok Unisex-Training Shoes Adults", brand: "REEBOK", price: 8999, mrp: 11500, offer: 22, category: "games", subcategory: "shoes", img: "assetsshoes/reebok1.jpg", images: ["assetsshoes/reebok1.jpg", "assetsshoes/reebok2.jpg", "assetsshoes/reebok3.jpg", "assetsshoes/reebok4.jpg"], description: "VIBRAM ECOSTEP Recycled Regrind Outsole, 3D Molded Tongue & Collar Foam Provides Excellent Comfort, Water Resistant Treated Vamp Mesh" },
    { id: 1023, name: "Reebok Men's Running Shoes ", brand: "REEBOK", price: 7999, mrp: 10000, offer: 20, category: "games", subcategory: "shoes", img: "assetsshoes/reebok11.jpg", images: ["assetsshoes/reebok11.jpg", "assetsshoes/reebok12.jpg", "assetsshoes/reebok13.jpg", "assetsshoes/reebok14.jpg"], description: "Zig Ocenica Lite" },
    { id: 1024, name: "Reebok Unisex-Speed 21 Tr", brand: "REEBOK", price: 6999, mrp: 8500, offer: 18, category: "games", subcategory: "shoes", img: "assetsshoes/reebok21.jpg", images: ["assetsshoes/reebok21.jpg", "assetsshoes/reebok22.jpg", "assetsshoes/reebok23.jpg", "assetsshoes/reebok24.jpg"], description: "Reebok designs, manufactures, distributes and sells fitness, running, and CrossFit sportswear, including clothing and footwear. Other items in the clothing line include T-shirts, hoodies, jackets, and pants. Fluoride Energy Foam: Provides lighter cushioning and a more responsive ride than the original fluotride foam" },
    { id: 1025, name: "Reebok Performance T-Shirt for Men ", brand: "REEBOK", price: 1099, mrp: 1500, offer: 27, category: "games", subcategory: "clothing", img: "shirt/reebok1.jpg", images: ["shirt/reebok1.jpg", "shirt/reebok2.jpg", "shirt/reebok3.jpg", "shirt/reebok4.jpg"], description: "Find your new favorite tee with our men's t-shirt, the perfect blend of classic style, great comfort and everyday durability. We believe that a great t-shirt is the foundation of any wardrobe, which is why we're focused on creating a piece that looks great, looks amazing, and is made to last. " },
    { id: 1026, name: "Reebok Women's Fitted Leggings", brand: "REEBOK", price: 1999, mrp: 2600, offer: 23, category: "games", subcategory: "clothing", img: "leggings/reebok1.jpg", images: ["leggings/reebok1.jpg", "leggings/reebok2.jpg", "leggings/reebok3.jpg", "leggings/reebok4.jpg"], description: "Crafted from a blend of polyester and elastane, these capris offer exceptional stretch and breathability, perfect for any active lifestyle." },
    { id: 1027, name: "Reebok Unisex Rack Sack Backpack", brand: "REEBOK", price: 699, mrp: 900, offer: 22, category: "games", subcategory: "accessories", img: "bags/reebok1.jpg", images: ["bags/reebok1.jpg", "bags/reebok2.jpg", "bags/reebok3.jpg", "bags/reebok4.jpg"], description: "This bag is made of high-quality polyester for durability and water resistance. It's perfect for days when you need to carry your essentials. " },
    { id: 1028, name: "Reebok Classic Fingerless Gym Gloves ", brand: "REEBOK", price: 599, mrp: 800, offer: 25, category: "games", subcategory: "accessories", img: "glove/reebok1.jpg", images: ["glove/reebok1.jpg", "glove/reebok2.jpg", "glove/reebok3.jpg", "glove/reebok4.jpg"], description: "Reebok Classic Fitness Gloves – Grip Stronger, Lift Smarter. Take charge of your fitness journey with the unmatched grip and support of Reebok Classic Fitness Gloves." },

    // Under-Armour Products
    { id: 1029, name: "Under Armour HOVR Sonic", brand: "UNDER ARMOUR", price: 8999, mrp: 12000, offer: 25, category: "games", subcategory: "shoes", img: "assetsshoes/under2.jpg", images: ["assetsshoes/under2.jpg", "assetsshoes/under1.jpg", "assetsshoes/under3.jpg", "assetsshoes/under4.jpg"], description: "The Under Armour HOVR Sonic provides zero gravity feel with responsive cushioning." },
    { id: 1030, name: "Under Armour Men's Infinite Elite Sneakers", brand: "UNDER ARMOUR", price: 10999, mrp: 14000, offer: 21, category: "games", subcategory: "shoes", img: "assetsshoes/under11.jpg", images: ["assetsshoes/under11.jpg", "assetsshoes/under12.jpg", "assetsshoes/under13.jpg", "assetsshoes/under14.jpg"], description: "The UA Infinite Pro has the right amount of support and new, spring UA HOVR+ cushioning to keep your feet fresh. So when the coach says, Keep going, you're going to be a speeder." },
    { id: 1031, name: "Under Armour Men's Charged Commit Tr 3", brand: "UNDER ARMOUR", price: 7499, mrp: 9500, offer: 21, category: "games", subcategory: "shoes", img: "assetsshoes/under21.jpg", images: ["assetsshoes/under21.jpg", "assetsshoes/under22.jpg", "assetsshoes/under23.jpg", "assetsshoes/under24.jpg"], description: "The lightweight mesh top keeps all air moving with textured overlay detailing. A dual-external heel counter hugs for your foot for added stability." },
    { id: 1032, name: "Under Armour Men Shirt", brand: "UNDER ARMOUR", price: 1499, mrp: 2000, offer: 25, category: "games", subcategory: "clothing", img: "shirt/under1.jpg", images: ["shirt/under1.jpg", "shirt/under2.jpg", "shirt/under3.jpg", "shirt/under4.jpg"], description: "This product contains chemicals known to the state of California to cause cancer and birth defects or other reproductive harm." },
    { id: 1033, name: "Under Armour - Men's Armor Twist QZ Fleece", brand: "UNDER ARMOUR", price: 2799, mrp: 3600, offer: 22, category: "games", subcategory: "clothing", img: "shirt/under11.jpg", images: ["shirt/under11.jpg", "shirt/under12.jpg", "shirt/under13.jpg", "shirt/under14.jpg"], description: "Armour Fleece® is light, breathable & stretchy for warmth that still lets you move. Soft inner layer traps heat to keep you warm & comfortable. ¼ zip front makes for easy layering. . ." },
    { id: 1034, name: "Under Armour Mens Men's UA Foundation Short Sleeve", brand: "UNDER ARMOUR", price: 1199, mrp: 1500, offer: 20, category: "games", subcategory: "clothing", img: "shirt/under21.jpg", images: ["shirt/under21.jpg", "shirt/under22.jpg", "shirt/under23.jpg", "shirt/under24.jpg"], description: "Everyone makes graphic Ts... but Under Armour makes them better. The fabric we use is light, soft, and quick-drying." },
    { id: 1035, name: "Under Armour Polyester 30 Cms Duffle Bag", brand: "UNDER ARMOUR", price: 2499, mrp: 3200, offer: 22, category: "games", subcategory: "accessories", img: "bags/under1.jpg", images: ["bags/under1.jpg", "bags/under2.jpg", "bags/under3.jpg", "bags/under2.jpg"], description: "Our tried-and-true UA undeniable bag keeps getting better. Lightweight in weight and made with incredibly durable materials, it's your go-to bag for everyday performance. Removable, paddled, the HeatGear shoulder strap can be easily placed in the side pocket. " },
    { id: 1036, name: "Under Armour Men Short", brand: "UNDER ARMOUR", price: 1599, mrp: 2000, offer: 20, category: "games", subcategory: "clothing", img: "leggings/under1.jpg", images: ["leggings/under1.jpg", "leggings/under2.jpg", "leggings/under3.jpg", "leggings/under4.jpg"], description: "HeatGear® fabric is ultra-soft and smooth for extreme comfort with very low weight. Mesh panel for extra breathability. " },

    // New Balance Products
    { id: 1037, name: "New Balance Mens 880v14 Sneaker", brand: "NEW BALANCE", price: 9999, mrp: 13000, offer: 23, category: "games", subcategory: "shoes", img: "assetsshoes/new1.jpg", images: ["assetsshoes/new1.jpg", "assetsshoes/new2.jpg", "assetsshoes/new3.jpg", "assetsshoes/new4.jpg"], description:"The Fresh Foam X 880v14 is an evolution in everyday reliability, featuring superior underfoot cushioning and a structured, supportive upper." },
    { id: 1038, name: "New Balance Men's 574 Legacy Sneakers", brand: "NEW BALANCE", price: 5999, mrp: 7500, offer: 20, category: "games", subcategory: "shoes", img: "assetsshoes/new11.jpg", images: ["assetsshoes/new11.jpg", "assetsshoes/new12.jpg", "assetsshoes/new13.jpg", "assetsshoes/new14.jpg"], description: "The new balance of 574 is undeniably a sign. Instantly recognizable and long-time popular, the 574 comes a long way from its origins as a multi-functional blend of trail and road running design." },
    { id: 1039, name: "New Balance Men's Rebel Running Shoes", brand: "NEW BALANCE", price: 8499, mrp: 10500, offer: 19, category: "games", subcategory: "shoes", img: "assetsshoes/new21.jpg", images: ["assetsshoes/new21.jpg", "assetsshoes/new22.jpg", "assetsshoes/new23.jpg", "assetsshoes/new24.jpg"], description: "Designed to be light and fast. Built with FuelCell foam to deliver maximum propulsion and speed with minimal weight. The FuelCell Rebel v4 will be your shoes for any type of running." },
    { id: 1040, name: "new balance Mens Top's T-Shirt", brand: "NEW BALANCE", price: 1299, mrp: 1700, offer: 24, category: "games", subcategory: "clothing", img: "shirt/new1.jpg", images: ["shirt/new1.jpg", "shirt/new2.jpg", "shirt/new3.jpg", "shirt/new4.jpg"], description: "The lightweight New Balance tee is the perfect top for feeling casual and cute. A relaxed fit and perfect color will help you savor the adventures ahead." },
    { id: 1041, name: "New Balance Core Joggers", brand: "NEW BALANCE", price: 2499, mrp: 3200, offer: 22, category: "games", subcategory: "clothing", img: "leggings/new1.jpg", images: ["leggings/new1.jpg", "leggings/new2.jpg", "leggings/new3.jpg", "leggings/new4.jpg"], description: "Comfortable New Balance Core Joggers with soft fleece lining." },
    { id: 1042, name: "New Balance Graphic Tank", brand: "NEW BALANCE", price: 1099, mrp: 1400, offer: 21, category: "games", subcategory: "clothing", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "The New Balance Graphic Tank features bold prints and breathable fabric." },
    { id: 1043, name: "New Balance 12i Pro Duffle Cricket Bag", brand: "NEW BALANCE", price: 2199, mrp: 2800, offer: 22, category: "games", subcategory: "accessories", img: "bags/new1.jpg", images: ["bags/new1.jpg", "bags/new2.jpg", "bags/new3.jpg", "bags/new4.jpg"], description: "Spacious New Balance Team Duffel with shoe compartment and wet pocket." },
    { id: 1044, name: "New Balance Athletic Socks", brand: "NEW BALANCE", price: 349, mrp: 450, offer: 22, category: "games", subcategory: "accessories", img: "assets/NiviaGymBag.jpg", images: ["assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg", "assets/NiviaGymBag.jpg"], description: "Cushioned New Balance Athletic Socks with arch support." },
];
  
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let manualDiscount = 20; // Change this value manually to set the discount percentage

// Load offers from localStorage or use defaults
function loadOffers() {
    const savedOffers = localStorage.getItem('productOffers');
    if (savedOffers) {
        return JSON.parse(savedOffers);
    }
    // Default offers based on product data
    const defaultOffers = {};
    products.forEach(p => {
        defaultOffers[p.id] = {
            offer: p.offer || 0,
            mrp: p.mrp || p.price
        };
    });
    return defaultOffers;
}

// Save offers to localStorage
function saveOffers(offers) {
    localStorage.setItem('productOffers', JSON.stringify(offers));
}

// Get offer for a specific product
function getProductOffer(productId) {
    const offers = loadOffers();
    return offers[productId] || { offer: 0, mrp: 0 };
}

// Update offer for a product
function updateProductOffer(productId, offer, mrp) {
    const offers = loadOffers();
    offers[productId] = {
        offer: parseInt(offer),
        mrp: parseInt(mrp)
    };
    saveOffers(offers);
}

// Sample reviews data
const reviews = {
    1: [
        { name: "John Doe", rating: 5, comment: "Excellent product! Highly recommend.", date: "2023-10-01" },
        { name: "Jane Smith", rating: 4, comment: "Good quality, but a bit pricey.", date: "2023-09-28" },
        { name: "Mike Johnson", rating: 5, comment: "Perfect for training sessions.", date: "2023-09-25" }
    ],
    2: [
        { name: "Sarah Wilson", rating: 4, comment: "Comfortable and durable shoes.", date: "2023-10-02" },
        { name: "Tom Brown", rating: 5, comment: "Great grip on the field.", date: "2023-09-30" }
    ],
    3: [
        { name: "Emily Davis", rating: 5, comment: "Amazing racket, great power.", date: "2023-09-27" },
        { name: "Chris Lee", rating: 4, comment: "Good for beginners.", date: "2023-09-24" },
        { name: "Anna Taylor", rating: 5, comment: "Excellent control and maneuverability.", date: "2023-09-22" }
    ],
    4: [
        { name: "David Miller", rating: 4, comment: "Stylish and functional bag.", date: "2023-10-03" },
        { name: "Lisa Garcia", rating: 5, comment: "Perfect for gym sessions.", date: "2023-09-29" }
    ],
    5: [
        { name: "Robert Martinez", rating: 5, comment: "High-quality shuttlecocks.", date: "2023-09-26" },
        { name: "Maria Rodriguez", rating: 4, comment: "Durable and consistent.", date: "2023-09-23" }
    ],
    6: [
        { name: "James Anderson", rating: 4, comment: "Good training ball.", date: "2023-10-04" },
        { name: "Patricia Thomas", rating: 5, comment: "Excellent for club use.", date: "2023-10-01" }
    ],
    7: [
        { name: "Michael Jackson", rating: 5, comment: "Great ball for matches.", date: "2023-09-28" },
        { name: "Jennifer White", rating: 4, comment: "Good balance of durability and feel.", date: "2023-09-25" }
    ],
    8: [
        { name: "William Harris", rating: 4, comment: "Comfortable boots for hard pitches.", date: "2023-10-05" },
        { name: "Linda Clark", rating: 5, comment: "Excellent performance.", date: "2023-10-02" }
    ],
    9: [
        { name: "Richard Lewis", rating: 5, comment: "Perfect club ball.", date: "2023-09-29" },
        { name: "Barbara Walker", rating: 4, comment: "Good resistance and comfort.", date: "2023-09-26" }
    ],
    10: [
        { name: "Joseph Hall", rating: 4, comment: "Good racket for beginners.", date: "2023-10-06" },
        { name: "Susan Young", rating: 5, comment: "Great power and control.", date: "2023-10-03" }
    ],
    // Accessories Products Reviews (11-15)
    11: [
        { name: "Kevin Wang", rating: 5, comment: "Great badminton net, easy to set up.", date: "2023-10-07" },
        { name: "Rachel Kim", rating: 4, comment: "Good quality net for recreational play.", date: "2023-10-04" }
    ],
    12: [
        { name: "Steve Rogers", rating: 4, comment: "Good grip tape, provides excellent hold.", date: "2023-10-08" },
        { name: "Diana Prince", rating: 5, comment: "Very comfortable and sweat-absorbent.", date: "2023-10-05" },
        { name: "Tony Stark", rating: 5, comment: "Perfect grip for my badminton games.", date: "2023-10-02" }
    ],
    13: [
        { name: "Bruce Banner", rating: 5, comment: "Keeps water cold for hours!", date: "2023-10-09" },
        { name: "Natasha Romanoff", rating: 4, comment: "Good bottle, easy to carry.", date: "2023-10-06" }
    ],
    14: [
        { name: "Clint Barton", rating: 4, comment: "Nice duffle bag, spacious interior.", date: "2023-10-10" },
        { name: "Wanda Maximoff", rating: 5, comment: "Love the design and compartments.", date: "2023-10-07" }
    ],
    15: [
        { name: "Peter Parker", rating: 4, comment: "Quick dry towel, very useful.", date: "2023-10-11" },
        { name: "Stephen Strange", rating: 5, comment: "Lightweight and absorbent.", date: "2023-10-08" }
    ],
    // Football Shoes Reviews (16-25)
    16: [
        { name: "Thor Odinson", rating: 5, comment: "Great running shoes, very comfortable.", date: "2023-10-12" },
        { name: "Jane Foster", rating: 4, comment: "Good cushioning for daily runs.", date: "2023-10-09" }
    ],
    17: [
        { name: "Loki Laufeyson", rating: 4, comment: "Stylish football shoes with good grip.", date: "2023-10-13" },
        { name: "Nick Fury", rating: 5, comment: "Excellent quality and durability.", date: "2023-10-10" },
        { name: "Phil Coulson", rating: 5, comment: "Great value for money.", date: "2023-10-07" }
    ],
    18: [
        { name: "Maria Hill", rating: 4, comment: "Comfortable and lightweight.", date: "2023-10-14" },
        { name: "Sam Wilson", rating: 5, comment: "Perfect for speed and agility.", date: "2023-11-01" }
    ],
    19: [
        { name: "Bucky Barnes", rating: 4, comment: "Good quality football shoes.", date: "2023-10-15" },
        { name: "T'Challa", rating: 5, comment: "Great grip on the field.", date: "2023-10-12" }
    ],
    21: [
        { name: "Shuri", rating: 5, comment: "Perfect for young players.", date: "2023-10-16" },
        { name: "Okoye", rating: 4, comment: "Good quality for kids.", date: "2023-10-13" }
    ],
    22: [
        { name: "M'Baku", rating: 4, comment: "Essential boots for regular players.", date: "2023-10-17" },
        { name: "Ayo", rating: 5, comment: "Great for synthetic pitches.", date: "2023-10-14" }
    ],
    23: [
        { name: "Groot", rating: 5, comment: "Impressive football shoes!", date: "2023-10-18" },
        { name: "Rocket Raccoon", rating: 4, comment: "Good performance boots.", date: "2023-10-15" },
        { name: "Drax", rating: 5, comment: "Very comfortable for long matches.", date: "2023-10-12" }
    ],
    24: [
        { name: "Nebula", rating: 4, comment: "Good football boots for regular play.", date: "2023-10-19" },
        { name: "Gamora", rating: 5, comment: "Great Viralto boots.", date: "2023-10-16" }
    ],
    25: [
        { name: "Star-Lord", rating: 5, comment: "Excellent speed boots.", date: "2023-10-20" },
        { name: "Mantis", rating: 4, comment: "Good for hard pitches.", date: "2023-10-17" }
    ],
    // Cricket Products Reviews (28-32)
    28: [
        { name: "Virat Kohli", rating: 5, comment: "Excellent cricket bat, great pickup.", date: "2023-10-21" },
        { name: "Rohit Sharma", rating: 5, comment: "Perfect weight and balance.", date: "2023-10-18" },
        { name: "Jasprit Bumrah", rating: 4, comment: "Good bat for training.", date: "2023-10-15" }
    ],
    29: [
        { name: "Ravichandran Ashwin", rating: 4, comment: "Good quality leather ball.", date: "2023-10-22" },
        { name: "Ravindra Jadeja", rating: 5, comment: "Excellent seam movement.", date: "2023-10-19" }
    ],
    30: [
        { name: "Hardik Pandya", rating: 5, comment: "Great padding and protection.", date: "2023-10-23" },
        { name: "KL Rahul", rating: 4, comment: "Comfortable batting pads.", date: "2023-10-20" }
    ],
    31: [
        { name: "Rishabh Pant", rating: 5, comment: "Excellent grip and comfort.", date: "2023-10-24" },
        { name: "Suryakumar Yadav", rating: 4, comment: "Good batting gloves.", date: "2023-10-21" }
    ],
    32: [
        { name: "Mohammed Shami", rating: 5, comment: "Great helmet, very safe.", date: "2023-10-25" },
        { name: "Shubman Gill", rating: 5, comment: "Comfortable and protective.", date: "2023-10-22" },
        { name: "Prithvi Shaw", rating: 4, comment: "Good quality helmet.", date: "2023-10-19" }
    ],
    // Golf Products Reviews (33-37)
    33: [
        { name: "Tiger Woods", rating: 5, comment: "Perfect set for beginners!", date: "2023-10-26" },
        { name: "Rory McIlroy", rating: 4, comment: "Good clubs to start with.", date: "2023-10-23" }
    ],
    34: [
        { name: "Jordan Spieth", rating: 4, comment: "Very soft feel golf balls.", date: "2023-10-27" },
        { name: "Brooks Koepka", rating: 5, comment: "Great distance and control.", date: "2023-10-24" }
    ],
    35: [
        { name: "Dustin Johnson", rating: 5, comment: "Excellent golf bag.", date: "2023-10-28" },
        { name: "Bryson DeChambeau", rating: 4, comment: "Perfect for trolley use.", date: "2023-10-25" }
    ],
    36: [
        { name: "Jon Rahm", rating: 5, comment: "Comfortable and durable glove.", date: "2023-10-29" },
        { name: "Collin Morikawa", rating: 4, comment: "Good grip glove.", date: "2023-10-26" }
    ],
    37: [
        { name: "Justin Thomas", rating: 5, comment: "Great waterproof shoes!", date: "2023-10-30" },
        { name: "Xander Schauffele", rating: 4, comment: "Comfortable for long rounds.", date: "2023-10-27" }
    ],
    // Hockey Products Reviews (38-42)
    38: [
        { name: "Harmanpreet Singh", rating: 5, comment: "Excellent composite stick!", date: "2023-10-31" },
        { name: "Chinglam", rating: 4, comment: "Lightweight and precise.", date: "2023-10-28" }
    ],
    39: [
        { name: "PR Sreejesh", rating: 5, comment: "Durable hockey ball.", date: "2023-11-01" },
        { name: "Manpreet Singh", rating: 4, comment: "Good quality ball.", date: "2023-10-29" }
    ],
    40: [
        { name: "Vijay Kumar", rating: 4, comment: "Good protection pads.", date: "2023-11-02" },
        { name: "Amit Rohidas", rating: 5, comment: "Comfortable shin pads.", date: "2023-10-30" }
    ],
    41: [
        { name: "Hardeep Singh", rating: 5, comment: "Great gloves for protection.", date: "2023-11-03" },
        { name: "Birendra Lakra", rating: 4, comment: "Good padding.", date: "2023-10-31" }
    ],
    42: [
        { name: "Surender Kumar", rating: 5, comment: "Excellent safety helmet.", date: "2023-11-04" },
        { name: "Varun Kumar", rating: 5, comment: "Great face guard.", date: "2023-11-01" }
    ],
    // Volleyball Products Reviews (43-46)
    43: [
        { name: "Wilfredo León", rating: 5, comment: "Great ball for beginners!", date: "2023-11-05" },
        { name: "Karch Kiral", rating: 4, comment: "Good quality volleyball.", date: "2023-11-02" }
    ],
    44: [
        { name: "Giovane Gavio", rating: 5, comment: "Professional quality net!", date: "2023-11-06" },
        { name: "Bernardo Rezende", rating: 4, comment: "Meets official standards.", date: "2023-11-03" }
    ],
    45: [
        { name: "Kobe Bryant", rating: 5, comment: "Great knee support!", date: "2023-11-07" },
        { name: "Kerri Walsh Jennings", rating: 4, comment: "Helps with recovery.", date: "2023-11-04" }
    ],
    46: [
        { name: "Karla Cortez", rating: 5, comment: "Excellent volleyball shoes!", date: "2023-11-08" },
        { name: "Micha Hutchinson", rating: 4, comment: "Good cushioning.", date: "2023-11-05" }
    ],
    // Cycling Products Reviews (47-58)
    47: [
        { name: "Chris Froome", rating: 5, comment: "Great mountain bike for leisure!", date: "2023-11-09" },
        { name: "Tadej Pogačar", rating: 4, comment: "Good for off-road trails.", date: "2023-11-06" },
        { name: "Jonas Vingegaard", rating: 5, comment: "Perfect for urban cycling.", date: "2023-11-03" }
    ],
    48: [
        { name: "Mathieu van der Poel", rating: 5, comment: "Excellent helmet, very safe!", date: "2023-11-10" },
        { name: "Wout van Aert", rating: 4, comment: "Comfortable and protective.", date: "2023-11-07" }
    ],
    49: [
        { name: "Julian Alaphilippe", rating: 4, comment: "Good gloves for warm weather.", date: "2023-11-11" },
        { name: "Remco Evenepoel", rating: 5, comment: "Great grip and comfort.", date: "2023-11-08" }
    ],
    50: [
        { name: "Primož Roglič", rating: 5, comment: "Excellent cycling shoes!", date: "2023-11-12" },
        { name: "Sepp Kuss", rating: 4, comment: "Very comfortable for hot days.", date: "2023-11-09" }
    ],
    51: [
        { name: "Geraint Thomas", rating: 5, comment: "Great breathable jersey!", date: "2023-11-13" },
        { name: "Mark Cavendish", rating: 4, comment: "Comfortable for long rides.", date: "2023-11-10" }
    ],
    52: [
        { name: "Magnus Carlsen", rating: 5, comment: "Classic chess set!", date: "2023-11-14" },
        { name: "Hikaru Nakamura", rating: 4, comment: "Good quality board.", date: "2023-11-11" }
    ],
    53: [
        { name: "Ma Long", rating: 5, comment: "Great table tennis set!", date: "2023-11-15" },
        { name: "Fan Zhendong", rating: 5, comment: "Perfect for indoor fun.", date: "2023-11-12" },
        { name: "Jun Mizutani", rating: 4, comment: "Good paddles and balls.", date: "2023-11-09" }
    ],
    54: [
        { name: "Peter Sagan", rating: 5, comment: "Amazing XC bike!", date: "2023-11-16" },
        { name: "Tom Pidcock", rating: 4, comment: "Great entry-level mountain bike.", date: "2023-11-13" }
    ],
    55: [
        { name: " Nino Schurter", rating: 5, comment: "Excellent 27.5 bike!", date: "2023-11-17" },
        { name: "Kate Courtney", rating: 4, comment: "Good for mountain trails.", date: "2023-11-14" }
    ],
    56: [
        { name: "Rachel Atherton", rating: 5, comment: "Perfect for mixed terrains!", date: "2023-11-18" },
        { name: "Aaron Gwin", rating: 4, comment: "Great recreational bike.", date: "2023-11-15" }
    ],
    57: [
        { name: "Gee Atherton", rating: 4, comment: "Good starter bike.", date: "2023-11-19" },
        { name: "Mick Hannah", rating: 5, comment: "Great value for beginners.", date: "2023-11-16" }
    ],
    58: [
        { name: "Brandon Semenuk", rating: 5, comment: "Excellent EXPL40 bike!", date: "2023-11-20" },
        { name: "Brett Rheeder", rating: 4, comment: "Good for mixed terrains.", date: "2023-11-17" }
    ],
    // Nike Products Reviews (1001-1007)
    1001: [
        { name: "Usain Bolt", rating: 5, comment: "Amazing running shoes!", date: "2023-11-21" },
        { name: "Carl Lewis", rating: 4, comment: "Great comfort and style.", date: "2023-11-18" },
        { name: "Mo Farah", rating: 5, comment: "Perfect for casual wear.", date: "2023-11-15" }
    ],
    1002: [
        { name: "Eliud Kipchoge", rating: 5, comment: "Excellent running shoes!", date: "2023-11-22" },
        { name: "Haile Gebrselassie", rating: 4, comment: "Great foam midsole.", date: "2023-11-19" }
    ],
    1003: [
        { name: "Allyson Felix", rating: 5, comment: "Great training shoes!", date: "2023-11-23" },
        { name: "Shelly-Ann Fraser-Pryce", rating: 4, comment: "Comfortable mesh upper.", date: "2023-11-20" }
    ],
    1004: [
        { name: "Serena Williams", rating: 5, comment: "Excellent Dri-FIT t-shirt!", date: "2023-11-24" },
        { name: "Roger Federer", rating: 4, comment: "Breathable fabric.", date: "2023-11-21" }
    ],
    1005: [
        { name: "Simone Biles", rating: 5, comment: "Great workout tights!", date: "2023-11-25" },
        { name: "Naomi Osaka", rating: 4, comment: "Keeps sweat away.", date: "2023-11-22" }
    ],
    1006: [
        { name: "Lewis Hamilton", rating: 5, comment: "Nice duffel bag!", date: "2023-11-26" },
        { name: "Max Verstappen", rating: 4, comment: "Good quality bag.", date: "2023-11-23" }
    ],
    1007: [
        { name: "Cristiano Ronaldo", rating: 5, comment: "Great shin guards!", date: "2023-11-27" },
        { name: "Lionel Messi", rating: 4, comment: "Lightweight protection.", date: "2023-11-24" }
    ],
    // Adidas Products Reviews (1008-1014)
    1008: [
        { name: "Kevin De Bruyne", rating: 5, comment: "Incredible sneakers!", date: "2023-11-28" },
        { name: "Karim Benzema", rating: 4, comment: "Great energy return.", date: "2023-11-25" }
    ],
    1009: [
        { name: "Mohamed Salah", rating: 5, comment: "Excellent football shoes!", date: "2023-11-29" },
        { name: "Erling Haaland", rating: 4, comment: "Good for hard ground.", date: "2023-11-26" }
    ],
    1010: [
        { name: "Kylian Mbappé", rating: 5, comment: "Great speed shoes!", date: "2023-11-30" },
        { name: "Neymar Jr", rating: 4, comment: "Perfect for the field.", date: "2023-11-27" }
    ],
    1011: [
        { name: "Paul Pogba", rating: 5, comment: "Great adidas t-shirt!", date: "2023-12-01" },
        { name: "Gareth Bale", rating: 4, comment: "Comfortable fit.", date: "2023-11-28" }
    ],
    1012: [
        { name: "David Beckham", rating: 5, comment: "Excellent track pants!", date: "2023-12-02" },
        { name: "Zinedine Zidane", rating: 4, comment: "Great quality.", date: "2023-11-29" }
    ],
    1013: [
        { name: "Steven Gerrard", rating: 5, comment: "Spacious duffel bag!", date: "2023-12-03" },
        { name: "Frank Lampard", rating: 4, comment: "Multiple pockets.", date: "2023-11-30" }
    ],
    1014: [
        { name: "Steven Smith", rating: 5, comment: "Comfortable socks!", date: "2023-12-04" },
        { name: "Joe Root", rating: 4, comment: "Good cushioned sole.", date: "2023-12-01" }
    ],
    // Puma Products Reviews (1015-1021)
    1015: [
        { name: "Antoine Griezmann", rating: 5, comment: "Futuristic-retro sneakers!", date: "2023-12-05" },
        { name: "Luis Suarez", rating: 4, comment: "Great design.", date: "2023-12-02" }
    ],
    1016: [
        { name: "Sergio Aguero", rating: 5, comment: "Classic Future Rider!", date: "2023-12-06" },
        { name: "Fernando Torres", rating: 4, comment: "Comfortable fit.", date: "2023-12-03" }
    ],
    1017: [
        { name: "Virat Kohli", rating: 5, comment: "Great cricket shoes!", date: "2023-12-07" },
        { name: "Rohit Sharma", rating: 4, comment: "Durable and comfortable.", date: "2023-12-04" }
    ],
    1018: [
        { name: "Hardik Pandya", rating: 5, comment: "Nice cotton t-shirt!", date: "2023-12-08" },
        { name: "Ravindra Jadeja", rating: 4, comment: "Soft fabric.", date: "2023-12-05" }
    ],
    1019: [
        { name: "Jasprit Bumrah", rating: 5, comment: "Great running pants!", date: "2023-12-09" },
        { name: "Mohammed Shami", rating: 4, comment: "Comfortable fit.", date: "2023-12-06" }
    ],
    1020: [
        { name: "AB de Villiers", rating: 5, comment: "Nice backpack!", date: "2023-12-10" },
        { name: "Dale Steyn", rating: 4, comment: "Secure zip closure.", date: "2023-12-07" }
    ],
    1021: [
        { name: "Faf du Plessis", rating: 5, comment: "Cool cap!", date: "2023-12-11" },
        { name: "Kagiso Rabada", rating: 4, comment: "Good quality.", date: "2023-12-08" }
    ],
    // Reebok Products Reviews (1022-1028)
    1022: [
        { name: "Shawn Michaels", rating: 5, comment: "Great training shoes!", date: "2023-12-12" },
        { name: "The Rock", rating: 4, comment: "Comfortable workout shoes.", date: "2023-12-09" }
    ],
    1023: [
        { name: "John Cena", rating: 5, comment: "Nice running shoes!", date: "2023-12-13" },
        { name: "Edge", rating: 4, comment: "Good Zig technology.", date: "2023-12-10" }
    ],
    1024: [
        { name: "Randy Orton", rating: 5, comment: "Great training shoes!", date: "2023-12-14" },
        { name: "Roman Reigns", rating: 4, comment: "Good cushioning.", date: "2023-12-11" }
    ],
    1025: [
        { name: "Brock Lesnar", rating: 5, comment: "Excellent t-shirt!", date: "2023-12-15" },
        { name: "Triple H", rating: 4, comment: "Great comfort.", date: "2023-12-12" }
    ],
    1026: [
        { name: "Charlotte Flair", rating: 5, comment: "Great fitted leggings!", date: "2023-12-16" },
        { name: "Becky Lynch", rating: 4, comment: "Comfortable stretch.", date: "2023-12-13" }
    ],
    1027: [
        { name: "Seth Rollins", rating: 5, comment: "Nice rack sack!", date: "2023-12-17" },
        { name: "Drew McIntyre", rating: 4, comment: "Good quality.", date: "2023-12-14" }
    ],
    1028: [
        { name: "AJ Styles", rating: 5, comment: "Great gym gloves!", date: "2023-12-18" },
        { name: "Daniel Bryan", rating: 4, comment: "Good grip.", date: "2023-12-15" }
    ],
    // Under-Armour Products Reviews (1029-1036)
    1029: [
        { name: "Stephen Curry", rating: 5, comment: "Amazing HOVR Sonic!", date: "2023-12-19" },
        { name: "Klay Thompson", rating: 4, comment: "Zero gravity feel.", date: "2023-12-16" }
    ],
    1030: [
        { name: "Joel Embiid", rating: 5, comment: "Great Infinite Elite!", date: "2023-12-20" },
        { name: "Giannis Antetokounmpo", rating: 4, comment: "Fresh feet technology.", date: "2023-12-17" }
    ],
    1031: [
        { name: "Lonzo Ball", rating: 5, comment: "Nice Charged Commit!", date: "2023-12-21" },
        { name: "LaVar Ball", rating: 4, comment: "Lightweight mesh.", date: "2023-12-18" }
    ],
    1032: [
        { name: "Cam Newton", rating: 5, comment: "Great training shirt!", date: "2023-12-22" },
        { name: "Tom Brady", rating: 4, comment: "Quality material.", date: "2023-12-19" }
    ],
    1033: [
        { name: "Julius Peppers", rating: 5, comment: "Excellent fleece!", date: "2023-12-23" },
        { name: "J.J. Watt", rating: 4, comment: "Warm and comfortable.", date: "2023-12-20" }
    ],
    1034: [
        { name: "Anthony Joshua", rating: 5, comment: "Great foundation tee!", date: "2023-12-24" },
        { name: "Deontay Wilder", rating: 4, comment: "Light and quick-drying.", date: "2023-12-21" }
    ],
    1035: [
        { name: "Megan Rapinoe", rating: 5, comment: "Nice duffle bag!", date: "2023-12-25" },
        { name: "Alex Morgan", rating: 4, comment: "Durable material.", date: "2023-12-22" }
    ],
    1036: [
        { name: "Maliah Michel", rating: 5, comment: "Great shorts!", date: "2023-12-26" },
        { name: "Peyton Watson", rating: 4, comment: "Breathable fabric.", date: "2023-12-23" }
    ],
    // New Balance Products Reviews (1037-1044)
    1037: [
        { name: "Kawhi Leonard", rating: 5, comment: "Great 880v14 sneakers!", date: "2023-12-27" },
        { name: "Paul George", rating: 4, comment: "Reliable cushioning.", date: "2023-12-24" }
    ],
    1038: [
        { name: "James Harden", rating: 5, comment: "Classic 574 legacy!", date: "2023-12-28" },
        { name: "Russell Westbrook", rating: 4, comment: "Comfortable fit.", date: "2023-12-25" }
    ],
    1039: [
        { name: "Zion Williamson", rating: 5, comment: "Great Rebel running!", date: "2023-12-29" },
        { name: "Ja Morant", rating: 4, comment: "Maximum propulsion.", date: "2023-12-26" }
    ],
    1040: [
        { name: "Julius Randle", rating: 5, comment: "Nice casual tee!", date: "2023-12-30" },
        { name: "RJ Barrett", rating: 4, comment: "Relaxed fit.", date: "2023-12-27" }
    ],
    1041: [
        { name: "Jalen Brunson", rating: 5, comment: "Great joggers!", date: "2023-12-31" },
        { name: "Donte DiVincenzo", rating: 4, comment: "Soft fleece lining.", date: "2023-12-28" }
    ],
    1042: [
        { name: "Mitchell Robinson", rating: 5, comment: "Nice graphic tank!", date: "2024-01-01" },
        { name: "Josh Hart", rating: 4, comment: "Bold prints.", date: "2023-12-29" }
    ],
    1043: [
        { name: "Julius Erving", rating: 5, comment: "Great cricket bag!", date: "2024-01-02" },
        { name: "Patrick Ewing", rating: 4, comment: "Spacious with compartments.", date: "2023-12-30" }
    ],
    1044: [
        { name: "Rick Barry", rating: 5, comment: "Nice athletic socks!", date: "2024-01-03" },
        { name: "Chris Mullin", rating: 4, comment: "Cushioned support.", date: "2023-12-31" }
    ]
};

function displayProducts(filteredList) {
    const grid = document.getElementById('product-grid');
    const savedOffers = loadOffers();
    grid.innerHTML = filteredList.map((item, index) => {
        const savedOffer = savedOffers[item.id] || {};
        const discount = savedOffer.offer || item.offer || (index % 2 === 0 ? 10 : 20);
        const mrp = savedOffer.mrp || item.mrp || item.price;
        const offerPrice = mrp ? Math.round(mrp * (1 - discount / 100)) : item.price;
        return `
        <div class="card" onclick="openProductModal(${item.id})">
            <div style="position: relative;">
                <img src="${item.img}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: contain;">
                <div style="position: absolute; top: 10px; left: 10px; background: var(--gradient-red); color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold; font-size: 14px;">
                    ${discount}% OFF
                </div>
            </div>
            <div class="brand">${item.brand.toUpperCase()}</div>
            <h3>${item.name}</h3>
            <div class="price-container">
                ${mrp && mrp !== item.price ? `<span class="mrp">₹${mrp}</span>` : ''}
                <span class="offer-price">₹${offerPrice}</span>
            </div>
            <button class="add-btn" onclick="event.stopPropagation(); addToCart(${item.id})">ADD TO CART</button>
        </div>
    `}).join('');
}
  
function filterCategory(cat) {
    const filteredSection = document.getElementById('filtered-products-section');
    const allCategoriesSection = document.getElementById('all-categories-sections');
    const categoryTitle = document.getElementById('category-title');
    
    if(cat === 'all') {
        // Show all category sections
        filteredSection.style.display = 'none';
        allCategoriesSection.style.display = 'block';
        displayProducts(products);
        // Scroll to the products section
        const productsSection = document.querySelector('.container');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        // Hide all categories and show filtered section
        allCategoriesSection.style.display = 'none';
        filteredSection.style.display = 'block';
        
        const parts = cat.split('-');
        const category = parts[0];
        const subcategory = parts[1];
        let filtered;
        
        // Check if filtering by brand (nike, adidas, puma, reebok, under-armour, new-balance)
        const brandNames = ['nike', 'adidas', 'puma', 'reebok', 'under-armour', 'new-balance'];
        if (brandNames.includes(cat.toLowerCase())) {
            // Convert brand name to match product brand format
            let productBrand;
            if (cat.toLowerCase() === 'under-armour') {
                productBrand = 'UNDER ARMOUR';
            } else if (cat.toLowerCase() === 'new-balance') {
                productBrand = 'NEW BALANCE';
            } else {
                productBrand = cat.toUpperCase();
            }
            filtered = products.filter(p => p.brand.toUpperCase() === productBrand);
            
            // Update category title
            categoryTitle.textContent = cat.toUpperCase() + ' Products';
            displayFilteredProducts(filtered);
            
            // Scroll to the products section
            const productsSection = document.querySelector('.container');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }
            return;
        }
        
        if (subcategory) {
            filtered = products.filter(p => p.category === category && p.subcategory === subcategory);
            // Update category title with proper formatting
            categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' ' + 
                subcategory.charAt(0).toUpperCase() + subcategory.slice(1);
        } else {
            filtered = products.filter(p => p.category === category);
            // Update category title
            categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' Products';
        }
        
        displayFilteredProducts(filtered);
        
        // Scroll to the products section
        const productsSection = document.querySelector('.container');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Function to display filtered products in the filtered section
function displayFilteredProducts(filteredList) {
    const grid = document.getElementById('filtered-product-grid');
    const savedOffers = loadOffers();
    if (filteredList.length === 0) {
        grid.innerHTML = '<p style="padding: 20px; text-align: center;">No products found in this category.</p>';
        return;
    }
    
    grid.innerHTML = filteredList.map((item, index) => {
        const savedOffer = savedOffers[item.id] || {};
        const discount = savedOffer.offer || item.offer || (index % 2 === 0 ? 10 : 20);
        const mrp = savedOffer.mrp || item.mrp || item.price;
        const offerPrice = mrp ? Math.round(mrp * (1 - discount / 100)) : item.price;
        return `
        <div class="card" onclick="openProductModal(${item.id})">
            <div style="position: relative;">
                <img src="${item.img}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: contain;">
                <div style="position: absolute; top: 10px; left: 10px; background: var(--gradient-red); color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold; font-size: 14px;">
                    ${discount}% OFF
                </div>
            </div>
            <div class="brand">${item.brand.toUpperCase()}</div>
            <h3>${item.name}</h3>
            <div class="price-container">
                ${mrp && mrp !== item.price ? `<span class="mrp">₹${mrp}</span>` : ''}
                <span class="offer-price">₹${offerPrice}</span>
            </div>
            <button class="add-btn" onclick="event.stopPropagation(); addToCart(${item.id})">ADD TO CART</button>
        </div>
    `}).join('');
}
  
function addToCart(id, size = null) {
    const product = products.find(p => p.id === id);
    const cartItem = { ...product, size };
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}
  
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');

    if(cart.length === 0) {
        cartItems.innerHTML = '<p style="padding: 20px;">Your cart is empty.</p>';
        totalPrice.innerText = 'Total: ₹0';
        return;
    }

    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        total += item.price;
        const sizeText = item.size ? ` (Size: ${item.size})` : '';
        return `
            <div style="display: flex; align-items: center; padding: 15px; border-bottom: 1px solid #eee;">
                <img src="${item.img}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: contain; margin-right: 15px; border-radius: 5px;">
                <div style="flex: 1;">
                    <span style="font-weight: bold;">${item.name}${sizeText}</span>
                    <br>
                    <span style="color: #666;">₹${item.price}</span>
                </div>
                <button onclick="removeFromCart(${index})" style="background: none; border: none; color: #dc3545; font-size: 20px; cursor: pointer; padding: 5px;">&times;</button>
            </div>
        `;
    }).join('');

    totalPrice.innerText = `Total: ₹${total}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartUI();
}
  
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// Login Form Validation
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Set specific credentials for login
        const validEmail = 'user@nivia.com';
        const validPassword = 'password';

        if (email === validEmail && password === validPassword) {
            // Simulate successful login and redirect to home page
            window.location.href = 'index.html';
        } else {
            // Invalid credentials, do nothing
        }
    });
}

// Smooth scroll to products
function smoothScrollToProducts() {
    document.querySelector('.container').scrollIntoView({ behavior: 'smooth' });
}

// Product Modal Functions
function openProductModal(id) {
    window.location.href = `product.html?id=${id}`;
}

function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('product-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Buy Now function
function buyNow(id, size = null) {
    addToCart(id, size);
    checkout();
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    window.location.href = 'checkout.html';
}

// Toggle mobile menu
function toggleMenu() {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const menuToggle = document.getElementById('mobile-menu');
        const navLinks = document.getElementById('nav-links');

        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const menuToggle = document.getElementById('mobile-menu');
        const navLinks = document.getElementById('nav-links');

        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Toggle search input visibility
function toggleSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput.style.display === 'none' || searchInput.style.display === '') {
        searchInput.style.display = 'block';
        searchInput.focus(); // Focus on the input when shown
    } else {
        searchInput.style.display = 'none';
        searchInput.value = ''; // Clear input when hidden
        displayProducts(products); // Reset to show all products
    }
}

// Search products by name and show recommendations
function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    const recommendationsContainer = document.getElementById('search-recommendations');

    if (query.length === 0) {
        recommendationsContainer.classList.remove('show');
        displayProducts(products);
        return;
    }

    // Filter products that match the query
    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );

    // Show recommendations if there are matches (in the search bar dropdown)
    if (filtered.length > 0) {
        showRecommendations(filtered.slice(0, 8), query); // Show top 8 recommendations in dropdown
    } else {
        recommendationsContainer.classList.remove('show');
    }

    // Only update main product display if query is longer than 2 characters
    // This allows users to type and see dropdown recommendations before affecting the main grid
    if (query.length >= 2) {
        displayProducts(filtered);
    }
}

// Show search recommendations dropdown

// Show search recommendations dropdown
function showRecommendations(filteredProducts, query) {
    const recommendationsContainer = document.getElementById('search-recommendations');
    
    if (filteredProducts.length === 0) {
        recommendationsContainer.classList.remove('show');
        return;
    }

    // Build the HTML for recommendations
    recommendationsContainer.innerHTML = filteredProducts.map(product => {
        // Highlight matching text in product name
        const highlightedName = highlightMatch(product.name, query);
        const price = product.mrp ? Math.round(product.mrp * (1 - (product.offer || 20) / 100)) : product.price;
        
        return `
            <div class="recommendation-item" onclick="selectRecommendation(${product.id})">
                <img src="${product.img}" alt="${product.name}" class="recommendation-img">
                <div class="recommendation-info">
                    <div class="recommendation-name">${highlightedName}</div>
                    <div class="recommendation-brand">${product.brand}</div>
                </div>
                <div class="recommendation-price">₹${price}</div>
            </div>
        `;
    }).join('');

    recommendationsContainer.classList.add('show');
}

// Highlight matching text in search results
function highlightMatch(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// Handle recommendation selection
function selectRecommendation(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Hide recommendations
        document.getElementById('search-recommendations').classList.remove('show');

        // Clear search input
        document.getElementById('search-input').value = '';

        // Open product modal
        openProductModal(productId);
    }
}

// Hide recommendations when clicking outside
document.addEventListener('click', function(event) {
    const searchContainer = document.querySelector('.search-container');
    const recommendations = document.getElementById('search-recommendations');

    if (!searchContainer.contains(event.target)) {
        recommendations.classList.remove('show');
    }
});

// User Profile Dropdown Functions
function toggleUserDropdown() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('show');
}

// Close user dropdown when clicking outside
document.addEventListener('click', function(event) {
    const userProfile = document.querySelector('.user-profile');
    const dropdown = document.getElementById('user-dropdown');
    
    if (userProfile && !userProfile.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// Add event listener for search input
document.getElementById('search-input').addEventListener('input', searchProducts);

// Add keyboard navigation for search input
document.getElementById('search-input').addEventListener('keydown', function(event) {
    const recommendations = document.getElementById('search-recommendations');
    const items = recommendations.querySelectorAll('.recommendation-item');

    if (event.key === 'Escape') {
        recommendations.classList.remove('show');
        this.blur();
    } else if (event.key === 'Enter' && items.length > 0) {
        // Select first recommendation on Enter
        const firstItem = items[0];
        const productId = firstItem.onclick.toString().match(/selectRecommendation\((\d+)\)/)[1];
        selectRecommendation(parseInt(productId));
    }
});



// Initial Load - Display products in all sections
displayProducts(products);
displayCategorySections();

function displayCategorySections() {
    // Shoes Section - Filter products with subcategory "shoes"
    const shoesProducts = products.filter(p => p.subcategory === 'shoes');
    renderProductsToGrid('shoes-grid', shoesProducts);
    
    // Football Section - Filter products with category "football"
    const footballProducts = products.filter(p => p.category === 'football');
    renderProductsToGrid('football-grid', footballProducts);
    
    // Badminton Section - Filter products with category "badminton"
    const badmintonProducts = products.filter(p => p.category === 'badminton');
    renderProductsToGrid('badminton-grid', badmintonProducts);
    
    // Cricket Section - Filter products with category "cricket"
    const cricketProducts = products.filter(p => p.category === 'cricket');
    renderProductsToGrid('cricket-grid', cricketProducts);
    
    // Accessories Section - Filter products with category "accessories"
    const accessoriesProducts = products.filter(p => p.category === 'accessories');
    renderProductsToGrid('accessories-grid', accessoriesProducts);
    
    // Cycling Section - Filter products with category "cycling"
    const cyclingProducts = products.filter(p => p.category === 'cycling');
    renderProductsToGrid('cycling-grid', cyclingProducts);
    
    // Golf Section - Filter products with category "golf"
    const golfProducts = products.filter(p => p.category === 'golf');
    renderProductsToGrid('golf-grid', golfProducts);
    
    // Hockey Section - Filter products with category "hockey"
    const hockeyProducts = products.filter(p => p.category === 'hockey');
    renderProductsToGrid('hockey-grid', hockeyProducts);
    
    // Volleyball Section - Filter products with category "volleyball"
    const volleyballProducts = products.filter(p => p.category === 'volleyball');
    renderProductsToGrid('volleyball-grid', volleyballProducts);
}

function renderProductsToGrid(gridId, productList) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    const savedOffers = loadOffers();
    
    grid.innerHTML = productList.map((item, index) => {
        const savedOffer = savedOffers[item.id] || {};
        const discount = savedOffer.offer || item.offer || (index % 2 === 0 ? 10 : 20);
        const mrp = savedOffer.mrp || item.mrp || item.price;
        const offerPrice = mrp ? Math.round(mrp * (1 - discount / 100)) : item.price;
        return `
        <div class="card" onclick="openProductModal(${item.id})">
            <div style="position: relative;">
                <img src="${item.img}" alt="${item.name}" style="width: 100%; height: 200px; object-fit: contain;">
                <div style="position: absolute; top: 10px; left: 10px; background: var(--gradient-red); color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold; font-size: 14px;">
                    ${discount}% OFF
                </div>
            </div>
            <div class="brand">${item.brand.toUpperCase()}</div>
            <h3>${item.name}</h3>
            <div class="price-container">
                ${mrp && mrp !== item.price ? `<span class="mrp">₹${mrp}</span>` : ''}
                <span class="offer-price">₹${offerPrice}</span>
            </div>
            <button class="add-btn" onclick="event.stopPropagation(); addToCart(${item.id})">ADD TO CART</button>
        </div>
    `}).join('');
}
//![Sketch](Attachments/199EBC52-A058-4350-88B3-57BDEE824771.png)
