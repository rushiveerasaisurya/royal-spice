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
address,"24 Jubilee Hills Road, Banjara Hills, Hyderabad, Telangana 500034"
phone,+91 98480 45678
hours,"Daily: 12:00 PM – 11:30 PM"
maps_url,"https://maps.google.com/?q=Jubilee+Hills+Hyderabad+Telangana+500034"
footer_text,"Thank you for dining with us!"
`;

export const DEFAULT_MENU_CSV = `category,name,description,price,non_veg,available
Starters,Chicken 65,"Crispy boneless chicken tossed with fresh curry leaves, crushed garlic, and fiery red chillies.",180,TRUE,TRUE
Starters,Chicken Lollipop,"Frenched chicken winglets fried golden and glazed in a rich ginger-garlic chilli reduction.",220,TRUE,TRUE
Starters,Chilli Chicken,"Wok-tossed tender chicken pieces with crisp bell peppers, spring onions, and roasted chilli sauce.",200,TRUE,TRUE
Starters,Apollo Fish,"Hyderabadi-style boneless fish fillets pan-tossed with aromatic spices, curry leaves, and lime.",250,TRUE,TRUE
Tandoor & Kebabs,Chicken Majestic,"Velvety spiced chicken strips coated in a creamy yogurt-cashew and green chilli masala.",240,TRUE,TRUE
Tandoor & Kebabs,Tandoori Chicken,"Half spring chicken marinated overnight in hung curd and Kashmiri spices, roasted over glowing charcoal.",280,TRUE,TRUE
Tandoor & Kebabs,Royal Chicken Tikka,"Succulent boneless chicken morsels charred in our clay tandoor with charred peppers and mint chutney.",250,TRUE,TRUE
Tandoor & Kebabs,Charcoal Seekh Kebab,"Hand-minced spiced skewers flame-grilled over live embers with roasted cumin and fresh herbs.",310,TRUE,TRUE
Biryani,Chicken Dum Biryani,"Long-grain saffron basmati rice slow-cooked on dum with marinated chicken, mint, and crisp birista.",220,TRUE,TRUE
Biryani,Special Chicken Biryani,"Aromatic royal biryani layered with spiced boneless chicken, roasted cashews, and saffron.",260,TRUE,TRUE
Biryani,Mutton Biryani,"Tender slow-braised goat cuts steamed with fragrant basmati rice, whole spices, and caramelized onions.",320,TRUE,TRUE
Biryani,Chicken Fry Piece Biryani,"Fragrant spiced biryani rice topped with crisp Andhra-style roasted masala chicken pieces.",250,TRUE,TRUE
Biryani,Coastal Prawns Biryani,"Juicy coastal prawns simmered in coastal masala and layered with aromatic saffron basmati rice.",340,TRUE,TRUE
Main Course,Chicken Curry,"Homestyle bone-in chicken simmered in a rich roasted onion, tomato, and freshly ground spice gravy.",200,TRUE,TRUE
Main Course,Butter Chicken,"Char-grilled chicken tikka folded into a velvety tomato, butter, and cashew makhani sauce.",260,TRUE,TRUE
Main Course,Mutton Curry,"Slow-cooked goat curry in a deep mahogany masala of whole spices, shallots, and fresh coriander.",300,TRUE,TRUE
Main Course,Kadai Chicken,"Succulent chicken sautéed in an iron kadai with crushed coriander seeds, capsicum, and rich tomato gravy.",240,TRUE,TRUE
Breads & Desserts,Butter Garlic Naan,"Hand-stretched clay-oven flatbread brushed with melted garlic butter and fresh coriander.",60,FALSE,TRUE
Breads & Desserts,Tandoori Roti,"Crisp whole-wheat flatbread baked fresh on the glowing walls of our traditional tandoor.",35,FALSE,TRUE
Breads & Desserts,Double Ka Meetha,"Royal Hyderabadi saffron bread pudding soaked in cardamom milk and garnished with toasted nuts.",110,FALSE,TRUE
Breads & Desserts,Royal Mango Lassi,"Velvety chilled yogurt churned with ripe Alphonso mango pulp and a hint of green cardamom.",90,FALSE,TRUE
`;
