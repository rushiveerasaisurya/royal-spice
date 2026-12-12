/**
 * Mirror of the ROYAL SPICE Google Sheets structure ("Menu" and "Restaurant" tabs).
 * Serves as an instant fallback if the connected Google Sheet is not yet shared publicly
 * or if the guest's device is temporarily offline.
 */

export const DEFAULT_RESTAURANT_CSV = `field,value
name,ROYAL SPICE
tagline,"Authentic Taste. Royal Flavours."
edition,"The Royal Tasting Book"
welcome_title,"A Celebration of Royal Indian Spice"
welcome_note,"Slow-simmered gravies, aromatic aged basmati rice, and charcoal-kissed tandoor delicacies crafted fresh to order."
logo,
address,"24 Jubilee Hills Road, Banjara Hills, Hyderabad, Telangana 500034"
phone,+91 98480 45678
hours,"Daily: 12:00 PM – 11:30 PM"
maps_url,"https://maps.google.com/?q=Jubilee+Hills+Hyderabad+Telangana+500034"
footer_text,"Thank you for dining with us!"
`;

export const DEFAULT_MENU_CSV = `category,name,description,price,image,non_veg,available
Starters,Chicken 65,"Crispy boneless chicken tossed with fresh curry leaves, crushed garlic, and fiery red chillies.",180,/images/menu/chicken-65.jpg,TRUE,TRUE
Starters,Chicken Lollipop,"Frenched chicken winglets fried golden and glazed in a rich ginger-garlic chilli reduction.",220,/images/menu/chicken-lollipop.jpg,TRUE,TRUE
Starters,Chilli Chicken,"Wok-tossed tender chicken pieces with crisp bell peppers, spring onions, and roasted chilli sauce.",200,/images/menu/chilli-chicken.jpg,TRUE,TRUE
Starters,Apollo Fish,"Hyderabadi-style boneless fish fillets pan-tossed with aromatic spices, curry leaves, and lime.",250,/images/menu/apollo-fish.jpg,TRUE,TRUE
Starters,Chicken Majestic,"Velvety spiced chicken strips coated in a creamy yogurt-cashew and green chilli masala.",240,/images/menu/chicken-majestic.jpg,TRUE,TRUE
Tandoor & Kebabs,Tandoori Chicken,"Half spring chicken marinated overnight in hung curd and Kashmiri spices, roasted over glowing charcoal.",280,/images/menu/tandoori-chicken.jpg,TRUE,TRUE
Tandoor & Kebabs,Royal Chicken Tikka,"Succulent boneless chicken morsels charred in our clay tandoor with charred peppers and mint chutney.",250,/images/menu/chicken-tikka.jpg,TRUE,TRUE
Tandoor & Kebabs,Charcoal Seekh Kebab,"Hand-minced spiced skewers flame-grilled over live embers with roasted cumin and fresh herbs.",310,/images/menu/seekh-kebab.jpg,TRUE,TRUE
Biryani,Chicken Dum Biryani,"Long-grain saffron basmati rice slow-cooked on dum with marinated chicken, mint, and crisp birista.",220,/images/menu/chicken-dum-biryani.jpg,TRUE,TRUE
Biryani,Special Chicken Biryani,"Aromatic royal biryani layered with spiced boneless chicken, roasted cashews, and saffron.",260,/images/menu/special-chicken-biryani.jpg,TRUE,TRUE
Biryani,Mutton Biryani,"Tender slow-braised goat cuts steamed with fragrant basmati rice, whole spices, and caramelized onions.",320,/images/menu/mutton-biryani.jpg,TRUE,TRUE
Biryani,Chicken Fry Piece Biryani,"Fragrant spiced biryani rice topped with crisp Andhra-style roasted masala chicken pieces.",250,/images/menu/chicken-fry-piece-biryani.jpg,TRUE,TRUE
Biryani,Coastal Prawns Biryani,"Juicy coastal prawns simmered in coastal masala and layered with aromatic saffron basmati rice.",340,/images/menu/prawns-biryani.jpg,TRUE,TRUE
Main Course,Chicken Curry,"Homestyle bone-in chicken simmered in a rich roasted onion, tomato, and freshly ground spice gravy.",200,/images/menu/chicken-curry.jpg,TRUE,TRUE
Main Course,Butter Chicken,"Char-grilled chicken tikka folded into a velvety tomato, butter, and cashew makhani sauce.",260,/images/menu/butter-chicken.jpg,TRUE,TRUE
Main Course,Mutton Curry,"Slow-cooked goat curry in a deep mahogany masala of whole spices, shallots, and fresh coriander.",300,/images/menu/mutton-curry.jpg,TRUE,TRUE
Main Course,Kadai Chicken,"Succulent chicken sautéed in an iron kadai with crushed coriander seeds, capsicum, and rich tomato gravy.",240,/images/menu/kadai-chicken.jpg,TRUE,TRUE
Breads & Desserts,Butter Garlic Naan,"Hand-stretched clay-oven flatbread brushed with melted garlic butter and fresh coriander.",60,/images/menu/garlic-naan.jpg,FALSE,TRUE
Breads & Desserts,Tandoori Roti,"Crisp whole-wheat flatbread baked fresh on the glowing walls of our traditional tandoor.",35,/images/menu/tandoori-roti.jpg,FALSE,TRUE
Breads & Desserts,Double Ka Meetha,"Royal Hyderabadi saffron bread pudding soaked in cardamom milk and garnished with toasted nuts.",110,/images/menu/double-ka-meetha.jpg,FALSE,TRUE
Breads & Desserts,Royal Mango Lassi,"Velvety chilled yogurt churned with ripe Alphonso mango pulp and a hint of green cardamom.",90,/images/menu/mango-lassi.jpg,FALSE,TRUE
`;
