const BOARD_SIZES = [52, 78, 104];
const codeCounts = { A: 26, B: 32, C: 29, D: 26, E: 24, F: 25, G: 21, H: 23, M: 15 };
const groupStarts = {};
const realMardRgbText = `
A1 255 246 212
A2 246 249 229
A3 255 251 170
A4 255 223 88
A5 254 207 77
A6 255 168 12
A7 255 136 55
A8 234 196 49
A9 241 170 143
A10 255 143 66
A11 255 225 161
A12 244 179 156
A13 255 177 0
A14 255 101 16
A15 218 240 92
A16 249 251 190
A17 255 217 118
A18 255 202 154
A19 236 122 146
A20 229 190 85
A21 255 229 150
A22 247 232 152
A23 240 203 177
A24 245 252 209
A25 246 212 135
A26 255 203 75
B1 210 227 24
B2 121 205 65
B3 130 215 161
B4 101 223 79
B5 95 200 115
B6 73 209 174
B7 0 150 150
B8 8 119 79
B9 24 56 35
B10 131 207 195
B11 90 106 39
B12 4 95 69
B13 226 255 179
B14 157 209 46
B15 37 75 60
B16 208 252 173
B17 140 161 42
B18 210 217 88
B19 73 188 169
B20 232 253 236
B21 24 139 129
B22 12 92 91
B23 61 70 27
B24 234 252 182
B25 83 135 113
B26 138 122 64
B27 210 222 182
B28 159 244 194
B29 187 215 71
B30 245 255 230
B31 191 225 194
B32 159 186 92
C1 213 227 222
C2 187 241 244
C3 115 192 223
C4 51 179 225
C5 0 163 202
C6 88 160 217
C7 5 136 204
C8 0 95 158
C9 8 111 185
C10 82 180 224
C11 0 169 185
C12 28 55 90
C13 206 224 240
C14 235 245 244
C15 0 170 173
C16 0 76 125
C17 91 212 246
C18 54 81 92
C19 15 144 157
C20 0 132 183
C21 221 236 250
C22 132 186 194
C23 203 219 219
C24 136 189 226
C25 179 236 224
C26 62 158 191
C27 233 240 243
C28 194 205 227
C29 88 107 143
D1 114 146 226
D2 110 140 204
D3 19 65 154
D4 30 49 117
D5 184 80 178
D6 173 146 233
D7 95 45 145
D8 215 205 241
D9 189 178 230
D10 37 27 88
D11 162 187 231
D12 207 139 190
D13 184 0 150
D14 161 55 167
D15 74 56 138
D16 220 232 246
D17 174 206 240
D18 179 142 219
D19 232 210 234
D20 180 96 195
D21 132 42 148
D22 75 94 158
D23 214 210 226
D24 119 118 209
D25 56 55 168
D26 221 200 221
E1 253 214 201
E2 255 216 244
E3 255 160 195
E4 246 122 171
E5 218 91 149
E6 255 75 120
E7 158 21 107
E8 255 225 230
E9 243 120 202
E10 190 49 109
E11 255 232 218
E12 255 165 198
E13 181 56 131
E14 255 221 199
E15 229 198 208
E16 249 242 235
E17 231 220 230
E18 255 211 230
E19 255 213 236
E20 243 220 232
E21 189 156 163
E22 197 120 165
E23 163 122 155
E24 244 232 255
F1 255 127 103
F2 255 93 70
F3 227 86 74
F4 199 39 13
F5 190 10 39
F6 131 65 30
F7 115 0 55
F8 171 0 34
F9 222 121 149
F10 171 97 60
F11 92 41 41
F12 243 68 97
F13 198 66 57
F14 255 165 187
F15 188 0 24
F16 255 215 203
F17 241 157 138
F18 220 123 69
F19 199 70 81
F20 216 168 158
F21 235 157 185
F22 255 212 212
F23 234 132 116
F24 247 193 197
F25 252 87 104
G1 255 231 200
G2 255 214 195
G3 238 182 148
G4 217 165 140
G5 244 150 48
G6 241 153 55
G7 172 116 91
G8 105 74 66
G9 247 204 157
G10 199 131 47
G11 211 195 145
G12 230 185 134
G13 198 123 79
G14 141 98 66
G15 246 247 226
G16 242 231 215
G17 120 101 98
G18 254 245 235
G19 240 171 71
G20 174 105 73
G21 191 140 110
H2 255 255 255
H3 155 155 155
H4 109 109 109
H5 77 77 77
H6 58 58 58
H7 0 0 0
H8 255 240 241
H9 227 230 223
H10 226 224 231
H11 188 184 181
H12 247 243 225
H13 234 221 200
H14 184 200 197
H15 153 171 172
H16 68 66 54
H17 250 251 245
H18 254 254 238
H19 251 242 228
H20 158 174 173
H21 253 255 242
H22 237 237 231
H23 180 184 167
M1 174 187 168
M2 114 147 118
M3 106 136 144
M4 190 179 157
M5 184 183 140
M6 178 172 147
M7 188 159 148
M8 150 131 129
M9 179 157 136
M10 183 150 163
M11 176 150 185
M12 104 89 81
M13 199 149 130
M14 202 105 79
M15 146 159 169
`;
const realMardRgb = parseRealMardRgb(realMardRgbText);
const ramps = {
  A: ["#fffbe7", "#fff176", "#ffc55a", "#f47d4f", "#d44f45", "#f5e4ad"],
  B: ["#e7ffd8", "#b7ef7d", "#62d96f", "#2f9d58", "#145a3b", "#d9e5ba"],
  C: ["#e4ffff", "#96edf0", "#46c9d8", "#1d82c8", "#1f407e", "#bfd7dc"],
  D: ["#e9e4ff", "#bcb2ff", "#7d65d4", "#a140b3", "#3a174f", "#d9d5f3"],
  E: ["#ffe7ef", "#f9b8ce", "#ed6aa4", "#c12d7c", "#f2cab8", "#c7a4b9"],
  F: ["#ffd8d8", "#ff8b82", "#ed423f", "#a92325", "#5c1819", "#ffb58f"],
  G: ["#f7ead4", "#d9ac61", "#a56b34", "#704124", "#c96432", "#efe4ce"],
  H: ["#ffffff", "#e7e7e2", "#bdbdb8", "#7e807a", "#2f322f", "#050505"],
  M: ["#d8d9cf", "#a7b4a4", "#6f8178", "#876b72", "#65414d", "#c5c8c9"],
};
const codeHexOverrides = {
  A7: "#ff8f32",
  A8: "#ffe440",
  A20: "#ffd13d",
  A22: "#fff47a",
  A25: "#ffdf4d",
  A26: "#ffbd1e",
  B11: "#58762b",
  B32: "#b8e33d",
  B8: "#2f8746",
  B12: "#396d37",
  B28: "#83bd65",
  B29: "#d6e85e",
  C3: "#8edafa",
  C6: "#2374d4",
  C8: "#1d56bb",
  C21: "#ccefff",
  C24: "#78c4e9",
  C29: "#21306f",
  F3: "#ff4a43",
  F5: "#d71935",
  F8: "#ca0030",
  F10: "#8f421f",
  F11: "#5a2425",
  F15: "#d4002f",
  F17: "#e7a483",
  F18: "#db7a3f",
  E11: "#ffd6c8",
  E15: "#f3b49c",
  E18: "#e6a1a4",
  E23: "#8b6259",
  G4: "#e1c18e",
  G5: "#dd8d42",
  G6: "#e8953d",
  G9: "#f0c08c",
  G12: "#ead196",
  G13: "#b2744d",
  G16: "#eee6d7",
H1: "#ffffff",
  H2: "#f4f1e8",
  H3: "#d7d7d3",
  H5: "#5f625d",
  H7: "#050505",
};
const emptyColor = {
  code: "H1",
  group: "H",
  name: "Empty",
  hex: "transparent",
  rgb: [255, 255, 255],
  lab: rgbToLab([255, 255, 255]),
  profile: getColorProfile([255, 255, 255]),
  transparent: true,
};

const hueCandidateCodes = {
  yellow: ["A8", "A20", "A22", "A25", "A26", "G12"],
  orange: ["A7", "F18", "G5", "G6", "G9"],
  skin: ["E11", "E15", "E18", "F17", "F18", "G4", "G9"],
  darkSkin: ["E23", "G13", "F10", "F11", "F18", "G4"],
  red: ["F3", "F5", "F8", "F15", "F17"],
  brown: ["F10", "F11", "E23", "G4", "G12", "G13", "G16"],
  green: ["B11", "B32", "B8", "B12", "B28", "B29"],
  blue: ["C3", "C6", "C8", "C21", "C24", "C29"],
  neutral: ["H2", "H3", "H5", "H7"],
};

const STRATEGY_HINTS = {
  portrait: "优先肤色、五官、头发边缘和高光，适合头像、半身照和人物插画。",
  animal: "优先毛发层次、眼鼻深色和常见棕灰色，适合宠物、鸟类和野生动物。",
  landscape: "优先天空、水面、植被和土地层次，适合风景照、建筑外景和旅行照片。",
  graphic: "优先黑白边缘、高饱和块面和清晰主色，适合动漫、Logo、表情和像素风插画。",
  distance: "仅按色差做匹配，不加入题材偏置，适合手动微调或做基准对比。",
};

const BUILTIN_BRAND_CSV = {
  perler: `80-15179,Evergreen,48,85,69,Perlervault 80-15181,Light Grey,179,186,184,Perlervault 80-15182,Lavender,175,159,206,Perlervault 80-15199,Shamrock,0,143,83,Perlervault 80-15200,Cobalt,0,101,177,Perlervault 80-15201,Midnight,47,60,85,Perlervault 80-15202,Robin's Egg,169,205,213,Perlervault 80-15203,Flamingo,242,175,183,Perlervault 80-15204,Salmon,225,116,122,Perlervault 80-15205,Fawn,201,163,133,Perlervault 80-15206,Pewter,148,161,157,Perlervault 80-15207,Charcoal,79,89,90,Perlervault 80-15208,Toasted Marshmallow,222,218,206,Perlervault 80-15210,Orchid,177,98,142,Perlervault 80-15211,Tomato,209,67,55,Perlervault 80-15212,Spice,217,89,58,Perlervault 80-15213,Apricot,245,161,104,Perlervault 80-15214,Sherbet,216,228,124,Perlervault 80-15215,Mist,147,176,189,Perlervault 80-15216,Sky,74,192,216,Perlervault 80-15217,Lagoon,0,164,172,Perlervault 80-15218,Teal,4,127,138,Perlervault 80-15219,Fern,127,151,26,Perlervault 80-15220,Olive,105,110,49,Perlervault 80-15961,Cherry,157,43,58,Perlervault 80-19001,White,234,239,238,Perlervault 80-19002,Creme,225,226,187,Perlervault 80-19003,Yellow,231,206,62,Perlervault 80-19004,Orange,235,123,49,Perlervault 80-19005,Red,176,53,60,Perlervault 80-19006,Bubblegum,216,114,154,Perlervault 80-19007,Purple,104,75,134,Perlervault 80-19008,Dark Blue,14,80,146,Perlervault 80-19009,Light Blue,39,140,201,Perlervault 80-19010,Dark Green,0,123,78,Perlervault 80-19011,Light Green,24,199,177,Perlervault 80-19012,Brown,103,76,68,Perlervault 80-19017,Grey,144,148,151,Perlervault 80-19018,Black,50,50,52,Perlervault 80-19020,Rust,153,80,67,Perlervault 80-19021,Light Brown,147,104,72,Perlervault 80-19033,Peach,233,191,185,Perlervault 80-19035,Tan,197,172,144,Perlervault 80-19038,Magenta,224,66,132,Perlervault 80-19052,Pastel Blue,74,156,207,Perlervault 80-19053,Pastel Green,109,204,148,Perlervault 80-19054,Pastel Lavender,147,127,191,Perlervault 80-19056,Pastel Yellow,233,226,144,Perlervault 80-19057,Cheddar,251,177,70,Perlervault 80-19058,Toothpaste,150,209,212,Perlervault 80-19059,Hot Coral,221,89,91,Perlervault 80-19060,Plum,167,93,157,Perlervault 80-19061,Kiwi Lime,105,184,69,Perlervault 80-19062,Turquoise,0,152,197,Perlervault 80-19063,Blush,249,146,151,Perlervault 80-19070,Periwinkle Blue,102,131,183,Perlervault 80-19079,Light Pink,225,188,206,Perlervault 80-19080,Green,77,171,100,Perlervault 80-19083,Pink,212,84,150,Perlervault 80-19088,Raspberry,152,56,100,Perlervault 80-19090,Butterscotch,218,153,100,Perlervault 80-19091,Parrot Green,0,145,136,Perlervault 80-19092,Dark Grey,88,92,97,Perlervault 80-19093,Blueberry Creme,133,168,227,Perlervault 80-19096,Cranapple,132,57,71,Perlervault 80-19097,Prickly Pear,187,201,56,Perlervault 80-19098,Sand,229,190,158,Perlervault 80-15240,Mint,179,238,213,BIORIO 80-15241,Sour Apple,163,222,111,BIORIO 80-15242,Cotton Candy,244,121,176,BIORIO 80-15243,Grape,80,59,156,BIORIO 80-15244,Rose,210,93,114,BIORIO 80-15245,Iris,78,86,163,BIORIO 80-15246,Tangerine,253,89,24,BIORIO 80-15247,Forest,0,93,87,BIORIO 80-15248,Eggplant,111,50,85,BIORIO 80-15249,Honey,218,140,44,BIORIO 80-15250,Gingerbread,126,84,70,BIORIO 80-15251,Thistle,140,140,167,Exodeca1 80-15252,Slate Blue,94,109,123,Exodeca1 80-15253,Denim,76,99,136,Exodeca1 80-15254,Sage,154,169,142,Exodeca1 80-15255,Orange Cream,239,183,155,Exodeca1 80-15256,Fruit Punch,202,59,101,Exodeca1 80-15257,Fuchsia,203,89,185,Exodeca1 80-15258,Mulberry,113,72,117,Exodeca1 80-15259,Slime,200,200,92,Exodeca1 80-15260,Stone,152,140,140,Exodeca1 80-15261,Dark Spruce,20,49,59,Exodeca1 80-15262,Cocoa,57,41,40,Exodeca1 80-15265,Twilight Plum,198,133,177,Exodeca1 80-15266,Caribbean Sea,108,200,173,Exodeca1 80-15267,Frosted Lilac,205,183,195,Exodeca1 80-15273,Brick,252,149,116,toptierbeads.com 80-15274,Rich Butter,246,202,105,toptierbeads.com 80-15275,Peacock,0,144,172,toptierbeads.com 80-15276,Carnation Pink,248,199,201,rYonder 80-15089,Neon Blue,64,106,225,LizzyJanee 80-15268,Sunflower,222,186,11,LizzyJanee 80-15269,Lemon,246,217,1,LizzyJanee 80-15263,Celery,190,212,166,LizzyJanee 80-15239,Mocha,200,182,147,LizzyJanee 80-15272,Coral,255,154,139,SteelSkyStudios`,
  hama: `H01,White,229,236,241,Jeppewl H02,Cream,228,228,197,Jeppewl H03,Yellow,233,199,4,Jeppewl H04,Orange,209,72,3,Jeppewl H05,Red,180,6,14,Jeppewl H06,Pink,234,138,165,Jeppewl H07,Purple,113,34,151,Jeppewl H08,Blue,2,57,163,Jeppewl H09,Light Blue,2,91,195,Jeppewl H10,Green,2,118,67,Jeppewl H11,Light Green,25,205,167,Jeppewl H12,Brown,62,39,26,Jeppewl H13,Transparent Red,192,36,53,LThanda H14,Transparent Yellow,228,170,50,galaxy H16,Transparent Green,55,184,118,LThanda H17,Grey,131,143,152,Jeppewl H18,Black,20,19,21,Jeppewl H19,Clear,216,210,206,LThanda H20,Reddish Brown,141,42,15,Jeppewl H21,Light Brown,190,108,33,Jeppewl H22,Dark Red,145,2,10,Jeppewl H24,Translucent Purple,104,62,154,LThanda H25,Translucent Brown,135,89,61,LThanda H26,Matt Rose,232,164,152,Jeppewl H27,Beige,220,177,142,Jeppewl H28,Dark Green,30,44,28,Jeppewl H29,Claret,191,1,66,Jeppewl H30,Burgundy,78,12,27,Jeppewl H31,Turquoise,72,154,185,Jeppewl H32,Neon Fuchsia,255,32,141,LThanda H33,Cerise,255,57,86,Jeppewl H34,Neon Yellow,229,239,19,LThanda H35,Neon Red,255,40,51,LThanda H36,Neon Blue,35,83,176,LThanda H37,Neon Green,6,183,60,LThanda H38,Neon Orange,253,134,0,LThanda H39,Fluorescent Yellow,241,242,28,LThanda H40,Fluorescent Orange,254,99,11,LThanda H41,Fluorescent Blue,38,89,178,LThanda H42,Fluorescent Green,12,189,81,LThanda H43,Pastel Yellow,231,228,90,Jeppewl H44,Pastel Red,249,97,96,Jeppewl H45,Pastel Purple,142,105,205,Jeppewl H46,Pastel Blue,81,174,228,Jeppewl H47,Pastel Green,128,223,150,Jeppewl H48,Pastel Pink,214,122,209,Jeppewl H49,Azure,15,172,209,Jeppewl H60,Teddybear Brown,240,152,30,Jeppewl H70,Light Grey,165,179,192,Jeppewl H71,Dark Grey,68,80,89,Jeppewl H75,Tan,183,140,109,Jeppewl H76,Nougat,138,89,55,Jeppewl H77,Cloudy White,206,209,200,Jeppewl H78,Light Peach,247,193,170,Jeppewl H79,Apricot,248,118,51,Jeppewl H82,Plum,145,23,90,Jeppewl H83,Petrol Blue,3,122,159,Jeppewl H84,Olive Green,104,120,54,Jeppewl H95,Pastel Rose,221,155,163,Jeppewl H96,Pastel Lilac,180,145,173,Jeppewl H97,Pastel Ice Blue,138,175,194,Jeppewl H98,Pastel Mint,148,204,164,Jeppewl H15,Transparent Blue,72,126,213,Exodeca1 H55,Green (Glow in the Dark),250,248,237,Exodeca1 H56,Red (Glow in the Dark),237,191,159,Exodeca1 H57,Blue (Glow in the Dark),196,208,227,Exodeca1 H61,Gold,217,147,80,Exodeca1 H62,Silver,72,71,74,Exodeca1 H63,Bronze,66,49,47,Exodeca1 H64,Pearl,239,235,228,Exodeca1 H72,Translucent Pink,240,151,176,Exodeca1 H73,Translucent Aqua,89,174,245,Exodeca1 H74,Translucent Lilac,91,85,189,Exodeca1 H101,Eucalyptus,169,195,155,Tryk47 H102,Forest Green,53,107,45,Tryk47 H103,Light Yellow,255,230,96,Tryk47 H104,Lime,188,209,34,Tryk47 H105,Light Apricot,255,172,120,Tryk47 H106,Light Lavender,204,197,237,Tryk47 H107,Lavender,106,135,193,Tryk47 H108,Aubergine,42,37,54,rYonder H109,Cloudy Grey,138,132,127,rYonder H110,Matcha,131,137,86,rYonder H111,Dark Blush,131,88,84,rYonder H112,Blush,173,138,130,rYonder H113,Aqua,95,136,123,rYonder H114,Cherry Red,154,44,49,rYonder H115,Bright Green,110,151,95,rYonder H116,Midnight Blue,34,40,56,rYonder H117,Taupe Grey,119,113,105,rYonder H118,Maroon Red,97,41,50,rYonder H119,Sky Blue,65,103,180,rYonder`,
  artkalA: `A01,White,234,238,243,Perlervault A02,Black,41,42,43,Perlervault A03,Tangerine,255,166,48,Perlervault A04,Yellow Orange,230,135,57,Perlervault A05,Tall Poppy,203,53,49,Perlervault A06,Red,182,25,39,Perlervault A07,Carnation Pink,225,130,176,Perlervault A08,Hot Pink,220,81,154,Perlervault A09,Magenta,218,67,131,Perlervault A10,Picasso,234,222,127,Perlervault A11,Yellow,234,193,37,Perlervault A12,Pistachio,151,207,135,Perlervault A13,Pastel Green,139,178,58,Perlervault A14,Green,0,144,83,Perlervault A15,Green Tea,0,118,95,Perlervault A16,Bright Carrot,249,111,64,Perlervault A17,Orange,235,96,39,Perlervault A18,Sky Blue,167,205,222,Perlervault A19,Baby Blue,46,171,216,Perlervault A20,Light Blue,0,132,206,Perlervault A21,Dark Blue,0,79,164,Perlervault A22,Bubble Gun,242,191,184,Perlervault A23,Sand,220,163,132,Perlervault A24,Beeswax,238,211,158,Perlervault A25,Lavender,138,126,194,Perlervault A26,Pastel Lavender,145,101,178,Perlervault A27,Purple,72,51,126,Perlervault A28,Marigold,178,121,56,Perlervault A29,Buccaneer,179,85,64,Perlervault A30,Redwood,154,69,65,Perlervault A31,Light Brown,137,93,73,Perlervault A32,Brown,101,70,61,Perlervault A33,Gray,149,150,152,Perlervault A34,Dark Gray,112,117,123,Perlervault A35,Silver,103,107,115,LThanda A36,Old Pink,206,109,131,Perlervault A37,True Blue,0,120,191,Perlervault A38,Turquoise,85,164,217,Perlervault A39,Shadow Green,158,201,205,Perlervault A40,Key Lomen Pie,205,192,63,Perlervault A41,Pastel Yellow,225,211,103,Perlervault A42,Sandstorm,225,200,53,Perlervault A43,Paprika,177,24,54,Perlervault A44,Burning Sand,238,146,124,Perlervault A46,Canary,226,230,93,Perlervault A47,Vanilla,233,193,166,Perlervault A48,Corn,236,192,61,Perlervault A49,Raspberry Pink,239,103,178,Perlervault A50,Maverick,192,183,215,Perlervault A51,Spring Sun,223,218,189,Perlervault A52,Butterfly Bush,79,57,137,Perlervault A53,Bright Green,142,195,36,Perlervault A54,Medium Turquoise,0,165,161,Perlervault A56,Oslo Gray,130,135,139,Perlervault A58,Black Rock,54,56,77,Perlervault A60,Sea Mist,178,215,206,Perlervault A69,Mine Shaft,56,62,68,Perlervault A70,Brunswick Green,21,56,56,Perlervault A71,Goldenrod,232,174,0,Perlervault A72,Pastel Orange,217,179,94,Perlervault A73,Sienna,187,104,51,Perlervault A74,Deer,191,145,104,Perlervault A75,Clay,170,116,78,Perlervault A76,Coral Red,236,98,94,Perlervault A77,Deep Chestnut,190,93,101,Perlervault A78,Red Wine,153,50,58,Perlervault A79,Light Sea Blue,104,196,210,Perlervault A80,Sea Blue,0,147,169,Perlervault A81,Steel Blue,90,176,191,Perlervault A82,Azure,0,158,194,Perlervault A83,Dark Steel Blue,0,132,178,Perlervault A84,Drark Algae,173,173,41,Perlervault A85,Dark Olive,143,142,60,Perlervault A86,Jade Green,0,125,43,Perlervault A87,Ghost While,212,216,211,Perlervault A88,Ash Grey,194,196,194,Perlervault A89,Light Gray,167,172,173,Perlervault A90,Charcoal Gray,86,90,94,Perlervault A91,Dandelion,206,164,51,Perlervault A92,Pale Skin,220,183,148,Perlervault A93,Warm Blush,221,146,133,Perlervault A94,Salmon,224,123,105,Perlervault A95,Apricot,239,127,97,Perlervault A96,Papaya,220,119,43,Perlervault A97,Himalaya Blue,106,174,219,Perlervault A98,Waterfall,97,187,211,Perlervault A99,Lagoon,39,155,190,Perlervault A100,Electric Blue,0,167,227,Perlervault A101,Pool Blue,0,119,202,Perlervault A102,Caribbian Blue,0,90,169,Perlervault A103,Deep Water,0,127,158,Perlervault A104,Petrol Blue,0,125,145,Perlervault A105,Wegdewood Blue,0,100,154,Perlervault A106,Pond Blue,0,108,159,Perlervault A107,Seashell Beige,207,193,121,Perlervault A108,Beige,196,174,100,Perlervault A109,Beach Beige,171,151,69,Perlervault A110,Caffe Latt茅,151,129,56,Perlervault A111,Oaktree Brown,144,124,65,Perlervault A112,Khaki,182,174,132,Perlervault A113,Light Greengray,165,159,101,Perlervault A114,Mossy Green,147,141,84,Perlervault A115,Earth Green,141,139,81,Perlervault A116,Sage Green,127,126,73,Perlervault A117,Pinetree Green,91,110,53,Perlervault A118,Frosty Blue,138,213,201,Perlervault A119,Polar Mint,124,210,165,Perlervault A120,Celadon Green,114,172,154,Perlervault A121,Eucalyptus,0,178,111,Perlervault A122,Clover Field,62,183,36,Perlervault A123,Pooltable Felt,13,117,53,Perlervault A124,Snake Green,0,125,110,Perlervault A125,Dark Eucalyptus,0,110,105,Perlervault A126,Marsmallow Rose,223,195,225,Perlervault A127,Light Grape,211,142,212,Perlervault A128,Rosebud Pink,213,166,186,Perlervault A129,Fuschia,214,102,142,Perlervault A130,Candy Violet,184,170,217,Perlervault A131,Flamingo,223,72,109,Perlervault A132,Pink Plum,188,60,166,Perlervault A133,Amethyst,128,56,151,Perlervault A134,Moonlight Blue,167,186,225,Perlervault A135,Summer Rain,175,184,223,Perlervault A136,Azur Blue,107,154,212,Perlervault A137,Cornflower Blue,90,137,206,Perlervault A138,Forget Me Not,101,138,208,Perlervault A139,Indigo,86,108,189,Perlervault A140,Horizon Blue,77,116,198,Perlervault A141,Cobolt,65,109,190,Perlervault A142,Royal Blue,48,66,158,Perlervault A143,Marine,2,66,136,Perlervault A144,Pale Yellow Moss,214,202,106,Perlervault A145,Bloodrose Red,157,26,56,Perlervault A146,Spearmint,128,183,161,Perlervault A147,Mocha,122,89,79,Perlervault A148,Creme,239,219,161,Perlervault A149,Iris Violet,136,132,208,Perlervault A150,Forrest Green,52,86,33,Perlervault A151,Lilac,174,173,220,Perlervault A152,Pale Lilac,188,195,225,Perlervault A153,Sahara Sand,227,192,154,Perlervault A154,Sunkissed Teint,197,139,96,Perlervault A155,Steel Grey,90,95,101,Perlervault A156,Iron Grey,76,81,86,Perlervault A157,Pepper,58,62,66,Perlervault`,
};

const CUSTOM_PALETTE_STORAGE_KEY = "pindou.custom-palettes.v1";
const ACTIVE_PALETTE_STORAGE_KEY = "pindou.active-palette.v1";

const state = {
  image: null,
  fileName: "",
  size: 52,
  width: 52,
  height: 52,
  sizeMode: "auto",
  zoom: 1,
  cells: [],
  details: [],
  stats: [],
  selectedCell: null,
  selectedCells: [],
  manualOverrides: [],
  selectedGroup: "A",
  gridLayout: null,
  activePaletteId: "mard-mini-221",
};

let paletteCatalog = [];
let palette = [];
const els = {
  input: document.querySelector("#imageInput"),
  fileName: document.querySelector("#fileName"),
  boardButtons: document.querySelectorAll("[data-size]"),
  autoButton: document.querySelector("[data-mode='auto']"),
  customWidth: document.querySelector("#customWidth"),
  customHeight: document.querySelector("#customHeight"),
  autoQuality: document.querySelector("#autoQuality"),
  autoHint: document.querySelector("#autoHint"),
  fitMode: document.querySelector("#fitMode"),
  palettePreset: document.querySelector("#palettePreset"),
  paletteMeta: document.querySelector("#paletteMeta"),
  importPaletteBtn: document.querySelector("#importPaletteBtn"),
  removePaletteBtn: document.querySelector("#removePaletteBtn"),
  paletteFileInput: document.querySelector("#paletteFileInput"),
  colorStrategy: document.querySelector("#colorStrategy"),
  strategyHint: document.querySelector("#strategyHint"),
  maxColors: document.querySelector("#maxColors"),
  showCodes: document.querySelector("#showCodes"),
  dither: document.querySelector("#dither"),
  whiteToEmpty: document.querySelector("#whiteToEmpty"),
  renderBtn: document.querySelector("#renderBtn"),
  downloadBtn: document.querySelector("#downloadBtn"),
  canvas: document.querySelector("#patternCanvas"),
  canvasWrap: document.querySelector("#canvasWrap"),
  emptyState: document.querySelector("#emptyState"),
  statsList: document.querySelector("#statsList"),
  replaceFrom: document.querySelector("#replaceFrom"),
  replaceTo: document.querySelector("#replaceTo"),
  replaceBtn: document.querySelector("#replaceBtn"),
  cellEditor: document.querySelector("#cellEditor"),
  selectedCellInfo: document.querySelector("#selectedCellInfo"),
  regionMode: document.querySelector("#regionMode"),
  groupPicker: document.querySelector("#groupPicker"),
  colorPicker: document.querySelector("#colorPicker"),
  clearCellBtn: document.querySelector("#clearCellBtn"),
  boardMeta: document.querySelector("#boardMeta"),
  colorMeta: document.querySelector("#colorMeta"),
  beadMeta: document.querySelector("#beadMeta"),
  zoomText: document.querySelector("#zoomText"),
  zoomOut: document.querySelector("#zoomOut"),
  zoomIn: document.querySelector("#zoomIn"),
  copyStats: document.querySelector("#copyStats"),
};

const ctx = els.canvas.getContext("2d", { willReadFrequently: true });

els.input.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  await applyImageFile(file);
});
document.addEventListener("paste", handleImagePaste);

document.querySelectorAll("[data-size], [data-mode='auto']").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-size], [data-mode='auto']").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    if (button.dataset.mode === "auto") {
      state.sizeMode = "auto";
    } else {
      state.sizeMode = "fixed";
      setDimensions(Number(button.dataset.size), Number(button.dataset.size));
    }
    markConfigDirty();
  });
});

[els.fitMode, els.colorStrategy, els.maxColors, els.showCodes, els.dither, els.whiteToEmpty, els.autoQuality].forEach((el) => {
  el.addEventListener("change", markConfigDirty);
});
els.colorStrategy.addEventListener("change", () => {
  renderStrategyHint();
  markConfigDirty();
});

els.palettePreset.addEventListener("change", () => {
  setActivePalette(els.palettePreset.value, false);
  markConfigDirty();
});
els.importPaletteBtn.addEventListener("click", () => els.paletteFileInput.click());
els.removePaletteBtn.addEventListener("click", removeActiveCustomPalette);
els.paletteFileInput.addEventListener("change", importCustomPalette);

[els.customWidth, els.customHeight].forEach((el) => {
  el.addEventListener("change", () => {
    state.sizeMode = "custom";
    document.querySelectorAll("[data-size], [data-mode='auto']").forEach((item) => item.classList.remove("active"));
    setDimensions(Number(els.customWidth.value), Number(els.customHeight.value));
    markConfigDirty();
  });
});

els.renderBtn.addEventListener("click", renderPattern);
els.downloadBtn.addEventListener("click", downloadPattern);
els.copyStats.addEventListener("click", copyStats);
els.replaceBtn.addEventListener("click", replaceColor);
els.canvas.addEventListener("pointerdown", selectCellFromCanvas);
window.addEventListener("wheel", handleCanvasWheel, { passive: false });
els.clearCellBtn.addEventListener("click", clearSelectedCell);
els.regionMode.addEventListener("change", renderCellEditor);
els.zoomOut.addEventListener("click", () => setZoom(Math.max(0.45, state.zoom - 0.15)));
els.zoomIn.addEventListener("click", () => setZoom(Math.min(2.5, state.zoom + 0.15)));

initializePaletteCatalog();
renderStrategyHint();
drawEmpty();
loadDemoIfRequested();

function initializePaletteCatalog() {
  const customPalettes = loadCustomPalettes();
  paletteCatalog = [
    {
      id: "mard-mini-221",
      name: "Mard Mini 221",
      source: "built-in",
      description: "Built-in 221-color mini bead palette.",
      colors: buildPalette(),
    },
    buildBrandPaletteEntry("perler-midi-103", "Perler Midi 103", "Brand palette derived from public beadcolors data.", BUILTIN_BRAND_CSV.perler),
    buildBrandPaletteEntry("hama-midi-119", "Hama Midi 119", "Brand palette derived from public beadcolors data.", BUILTIN_BRAND_CSV.hama),
    buildBrandPaletteEntry("artkal-a-157", "Artkal A 2.6mm 157", "Brand palette derived from public beadcolors data.", BUILTIN_BRAND_CSV.artkalA),
    ...customPalettes,
  ];
  renderPaletteOptions();
  const fallbackId = paletteCatalog[0]?.id;
  setActivePalette(state.activePaletteId || fallbackId, false);
}

function currentPaletteEntry() {
  return paletteCatalog.find((entry) => entry.id === state.activePaletteId) || paletteCatalog[0] || null;
}

function getColorLabel(color, paletteEntry = currentPaletteEntry()) {
  if (!color) return "";
  const paletteId = paletteEntry?.id || "";
  if (paletteId.startsWith("perler-")) {
    return color.name || color.code;
  }
  if (paletteId.startsWith("hama-") || paletteId.startsWith("artkal-")) {
    return `${color.code} ${color.name || ""}`.trim();
  }
  if (color.transparent) return color.code;
  return color.code;
}

function getCellCodeLabel(color, paletteEntry = currentPaletteEntry()) {
  if (!color) return "";
  const paletteId = paletteEntry?.id || "";
  if (paletteId.startsWith("perler-")) return color.code.replace(/^80-/, "").slice(-3);
  if (paletteId.startsWith("hama-")) return color.code.replace(/^H/i, "");
  if (paletteId.startsWith("artkal-")) return color.code.replace(/^A/i, "");
  return color.code;
}

function renderPaletteOptions() {
  const current = els.palettePreset.value;
  els.palettePreset.innerHTML = "";
  paletteCatalog.forEach((entry) => {
    const option = document.createElement("option");
    option.value = entry.id;
    option.textContent = `${entry.name} (${entry.colors.filter((color) => !color.transparent).length})`;
    els.palettePreset.appendChild(option);
  });
  if (current && [...els.palettePreset.options].some((option) => option.value === current)) {
    els.palettePreset.value = current;
  }
}

function setActivePalette(id, rerender = true) {
  const entry = paletteCatalog.find((item) => item.id === id) || paletteCatalog[0];
  if (!entry) return;
  state.activePaletteId = entry.id;
  palette = entry.colors;
  state.selectedGroup = getPaletteGroups()[0] || "A";
  els.palettePreset.value = entry.id;
  els.paletteMeta.textContent = `${entry.description} 共 ${palette.filter((color) => !color.transparent).length} 色。`;
  els.maxColors.max = String(Math.max(2, palette.filter((color) => !color.transparent).length));
  els.removePaletteBtn.hidden = entry.source !== "custom";
  localStorage.setItem(ACTIVE_PALETTE_STORAGE_KEY, entry.id);
  if (state.cells.length && rerender) {
    remapStateToPalette();
  }
  if (rerender) {
    renderReplaceOptions();
    if (state.selectedCell) renderCellEditor();
    renderPattern();
  }
}

function loadCustomPalettes() {
  try {
    const raw = localStorage.getItem(CUSTOM_PALETTE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => buildImportedPaletteEntry(entry))
      .filter(Boolean);
  } catch {
    return [];
  }
}

function saveCustomPalettes() {
  const customs = paletteCatalog
    .filter((entry) => entry.source === "custom")
    .map((entry) => ({
      id: entry.id,
      name: entry.name,
      source: entry.source,
      description: entry.description,
      rawColors: entry.rawColors,
    }));
  localStorage.setItem(CUSTOM_PALETTE_STORAGE_KEY, JSON.stringify(customs));
}

async function importCustomPalette(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const imported = parsePaletteFile(text, file.name);
    const entry = buildImportedPaletteEntry(imported);
    paletteCatalog = [...paletteCatalog.filter((item) => item.id !== entry.id), entry];
    saveCustomPalettes();
    renderPaletteOptions();
    setActivePalette(entry.id);
  } catch (error) {
    alert(error instanceof Error ? error.message : "Palette import failed.");
  } finally {
    els.paletteFileInput.value = "";
  }
}

function removeActiveCustomPalette() {
  const active = paletteCatalog.find((entry) => entry.id === state.activePaletteId);
  if (!active || active.source !== "custom") return;
  paletteCatalog = paletteCatalog.filter((entry) => entry.id !== active.id);
  saveCustomPalettes();
  renderPaletteOptions();
  setActivePalette(paletteCatalog[0]?.id);
}

function buildImportedPaletteEntry(entry) {
  if (!entry?.id || !entry?.name || !Array.isArray(entry.rawColors || entry.colors)) return null;
  const rawColors = Array.isArray(entry.rawColors) ? entry.rawColors : entry.colors;
  const colors = buildPaletteFromRawColors(rawColors);
  return {
    id: entry.id,
    name: entry.name,
    source: entry.source || "custom",
    description: entry.description || "Custom imported palette.",
    rawColors,
    colors,
  };
}

function buildBrandPaletteEntry(id, name, description, rawCsvText) {
  const rawColors = parseBrandCsvText(rawCsvText);
  return {
    id,
    name,
    source: "built-in",
    description,
    rawColors,
    colors: buildPaletteFromRawColors(rawColors),
  };
}

function parsePaletteFile(text, fileName) {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Palette file is empty.");
  if (fileName.toLowerCase().endsWith(".json")) {
    return normalizeImportedPalette(JSON.parse(trimmed), fileName);
  }
  return normalizeImportedPalette(parsePaletteCsv(trimmed), fileName);
}

function normalizeImportedPalette(payload, fileName) {
  if (Array.isArray(payload)) {
    return {
      id: slugify(fileName.replace(/\.[^.]+$/, "")),
      name: fileName.replace(/\.[^.]+$/, ""),
      source: "custom",
      description: "Imported from file.",
      rawColors: payload,
    };
  }
  if (payload && Array.isArray(payload.colors)) {
    return {
      id: slugify(payload.id || payload.name || fileName.replace(/\.[^.]+$/, "")),
      name: payload.name || fileName.replace(/\.[^.]+$/, ""),
      source: "custom",
      description: payload.description || "Imported from file.",
      rawColors: payload.colors,
    };
  }
  throw new Error("Palette format not supported. Use JSON {name, colors[]} or CSV.");
}

function parseBrandCsvText(text) {
  const records = [];
  const pattern = /([A-Za-z0-9-]+),([^,]+),(\d+),(\d+),(\d+),([^,]+)(?=\s+[A-Za-z0-9-]+,|$)/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    records.push({
      code: match[1],
      name: match[2],
      rgb: [Number(match[3]), Number(match[4]), Number(match[5])],
      contributor: match[6],
    });
  }
  if (!records.length) {
    throw new Error("Failed to parse built-in brand palette data.");
  }
  return records;
}

function parsePaletteCsv(text) {
  const rows = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split(",").map((part) => part.trim()));

  if (!rows.length) throw new Error("Palette CSV is empty.");
  const looksLikeHeader = rows[0].some((cell) => /code|hex|name|group|r|g|b/i.test(cell));
  const body = looksLikeHeader ? rows.slice(1) : rows;
  return body.map((parts, index) => {
    if (parts.length < 2) throw new Error(`Palette CSV line ${index + 1} is incomplete.`);
    if (parts[1]?.startsWith("#")) {
      return {
        code: parts[0],
        hex: parts[1],
        name: parts[2] || parts[0],
        group: parts[3] || "",
      };
    }
    if (parts.length < 4) throw new Error(`Palette CSV line ${index + 1} must be code,hex or code,r,g,b.`);
    return {
      code: parts[0],
      rgb: [Number(parts[1]), Number(parts[2]), Number(parts[3])],
      name: parts[4] || parts[0],
      group: parts[5] || "",
    };
  });
}

function buildPalette() {
  const colors = [];
  Object.entries(codeCounts).forEach(([group, count]) => {
    const ramp = ramps[group];
    const start = groupStarts[group] || 1;
    for (let index = start; index <= count; index += 1) {
      const code = `${group}${index}`;
      const t = count === 1 ? 0 : (index - 1) / (count - 1);
      const section = Math.min(ramp.length - 2, Math.floor(t * (ramp.length - 1)));
      const localT = t * (ramp.length - 1) - section;
      const realRgb = realMardRgb[code];
      if (code === "H1") {
        colors.push(emptyColor);
        continue;
      }
      const hex = realRgb ? rgbToHex(realRgb) : codeHexOverrides[code] || mixHex(ramp[section], ramp[section + 1], localT);
      const rgb = hexToRgb(hex);
      const lab = rgbToLab(rgb);
      colors.push(createPaletteColor({ code, group, hex, rgb }));
    }
  });
  return colors;
}

function buildPaletteFromRawColors(rawColors) {
  const colors = [];
  const seen = new Set();
  colors.push(emptyColor);
  rawColors.forEach((item, index) => {
    const code = String(item.code || item.id || `C${index + 1}`).trim();
    if (!code || code === "H1" || seen.has(code)) return;
    const hex = item.hex ? normalizeHex(item.hex) : rgbToHex(item.rgb || [item.r, item.g, item.b]);
    const rgb = item.rgb ? item.rgb.map(Number) : [Number(item.r), Number(item.g), Number(item.b)];
    const group = (item.group && String(item.group).trim()) || inferPaletteGroup(rgb);
    colors.push(createPaletteColor({ code, group, hex, rgb, name: item.name || code }));
    seen.add(code);
  });
  if (colors.length <= 1) {
    throw new Error("Imported palette does not contain any usable colors.");
  }
  return colors;
}

function createPaletteColor({ code, group, hex, rgb, name }) {
  const safeRgb = rgb.map((value) => clamp(Math.round(Number(value) || 0), 0, 255));
  const profile = getColorProfile(safeRgb);
  return {
    code,
    group,
    name: name || code,
    label: name || code,
    hex: normalizeHex(hex),
    rgb: safeRgb,
    lab: rgbToLab(safeRgb),
    profile,
  };
}

function parseRealMardRgb(text) {
  return Object.fromEntries(
    text
      .trim()
      .split(/\n+/)
      .map((line) => line.trim().split(/\s+/))
      .filter((parts) => parts.length === 4)
      .map(([code, r, g, b]) => [code, [Number(r), Number(g), Number(b)]]),
  );
}

function getPaletteGroups() {
  return [...new Set(palette.filter((color) => !color.transparent).map((color) => color.group))];
}

function remapStateToPalette() {
  if (!state.cells.length) return;
  state.cells = state.cells.map((color) => {
    if (!color || color.transparent) return color;
    return findNearest(color.rgb, palette);
  });
  state.stats = makeStats(state.cells);
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `palette-${Date.now()}`;
}

function normalizeHex(hex) {
  const raw = String(hex).trim().replace(/^#/, "");
  if (/^[0-9a-f]{6}$/i.test(raw)) return `#${raw.toLowerCase()}`;
  if (/^[0-9a-f]{3}$/i.test(raw)) {
    return `#${raw
      .split("")
      .map((part) => `${part}${part}`)
      .join("")
      .toLowerCase()}`;
  }
  throw new Error(`Invalid color hex: ${hex}`);
}

function inferPaletteGroup(rgb) {
  const profile = getColorProfile(rgb);
  const { h, s, v } = profile;
  if (v <= 0.14 || s <= 0.12) return "N";
  if (h >= 42 && h < 72) return "Y";
  if (h >= 18 && h < 42) return "O";
  if (h < 18 || h >= 345) return "R";
  if (h >= 72 && h < 165) return "G";
  if (h >= 165 && h < 255) return "B";
  if (h >= 255 && h < 330) return "P";
  return "M";
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = URL.createObjectURL(file);
  });
}

function loadImageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

function renderStrategyHint() {
  els.strategyHint.textContent = STRATEGY_HINTS[els.colorStrategy.value] || STRATEGY_HINTS.portrait;
}

async function applyImageFile(file, options = {}) {
  if (!file || !isSupportedImageFile(file)) return false;
  const { preserveInput = false } = options;
  state.fileName = file.name || buildClipboardImageName(file.type);
  resetManualOverrides();
  els.fileName.textContent = state.fileName;
  state.image = await loadImage(file);
  if (!preserveInput) {
    els.input.value = "";
  }
  renderPattern();
  return true;
}

async function handleImagePaste(event) {
  if (shouldIgnorePasteTarget(event.target)) return;
  const file = await extractImageFromClipboard(event.clipboardData);
  if (!file) return;
  event.preventDefault();
  try {
    await applyImageFile(file);
  } catch (error) {
    console.error("Failed to load pasted image", error);
  }
}

function shouldIgnorePasteTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("input, textarea, [contenteditable='true'], [contenteditable='']"));
}

async function extractImageFromClipboard(clipboardData) {
  const directFile = extractClipboardImageFile(clipboardData);
  if (directFile) return directFile;

  const htmlFile = await extractClipboardHtmlImage(clipboardData);
  if (htmlFile) return htmlFile;

  return await readClipboardImageViaApi();
}

function extractClipboardImageFile(clipboardData) {
  if (!clipboardData) return null;

  const itemList = Array.from(clipboardData.items || []);
  for (const item of itemList) {
    if (item.kind !== "file" || !item.type.startsWith("image/")) continue;
    const file = item.getAsFile?.();
    if (!file) continue;
    return ensureClipboardFileName(file);
  }

  const files = Array.from(clipboardData.files || []);
  for (const file of files) {
    if (!isSupportedImageFile(file)) continue;
    return ensureClipboardFileName(file);
  }

  return null;
}

async function extractClipboardHtmlImage(clipboardData) {
  if (!clipboardData?.getData) return null;
  const html = clipboardData.getData("text/html");
  if (!html) return null;
  const src = extractImageSrcFromHtml(html);
  if (!src) return null;
  return await fileFromImageSource(src);
}

function extractImageSrcFromHtml(html) {
  try {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const image = doc.querySelector("img");
    return image?.getAttribute("src") || "";
  } catch {
    return "";
  }
}

async function fileFromImageSource(src) {
  if (!src) return null;
  if (src.startsWith("data:image/")) {
    return dataUrlToFile(src);
  }
  if (/^(blob:|https?:)/i.test(src)) {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      if (!blob.type.startsWith("image/")) return null;
      return ensureClipboardFileName(new File([blob], buildClipboardImageName(blob.type), { type: blob.type }));
    } catch {
      return null;
    }
  }
  return null;
}

function dataUrlToFile(dataUrl) {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return null;
  const [, type, payload] = match;
  const binary = atob(payload);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return ensureClipboardFileName(new File([bytes], buildClipboardImageName(type), { type }));
}

async function readClipboardImageViaApi() {
  if (!navigator.clipboard?.read) return null;
  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const imageType = item.types.find((type) => type.startsWith("image/"));
      if (!imageType) continue;
      const blob = await item.getType(imageType);
      return ensureClipboardFileName(new File([blob], buildClipboardImageName(imageType), { type: imageType }));
    }
  } catch {
    return null;
  }
  return null;
}

function ensureClipboardFileName(file) {
  if (file.name) return file;
  return new File([file], buildClipboardImageName(file.type), { type: file.type || "image/png" });
}

function buildClipboardImageName(type = "image/png") {
  const ext = type.split("/")[1] || "png";
  return `clipboard-${new Date().toISOString().replace(/[:.]/g, "-")}.${ext}`;
}

function isSupportedImageFile(file) {
  if (!file) return false;
  if (file.type?.startsWith("image/")) return true;
  return /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name || "");
}

async function loadDemoIfRequested() {
  const demo = new URLSearchParams(location.search).get("demo");
  if (!demo) return;
  state.fileName = demo === "1" ? "sample-test.svg" : demo;
  resetManualOverrides();
  els.fileName.textContent = state.fileName;
  state.image = await loadImageFromUrl(demo === "1" ? "./sample-test.svg" : `./${demo}`);
  renderPattern();
}

function renderPattern() {
  if (!state.image) {
    drawEmpty();
    return;
  }

  clearConfigDirty();

  if (state.sizeMode === "auto") {
    const recommendation = recommendSize(state.image, els.autoQuality.value);
    setDimensions(recommendation.width, recommendation.height, false);
    els.autoHint.textContent = `自动推荐：${recommendation.width} x ${recommendation.height}，${recommendation.reason}`;
  } else {
    els.autoHint.textContent = "自动尺寸会按图片比例和细节复杂度推荐宽高。";
  }

  const width = state.width;
  const height = state.height;
  const paletteColorCount = Math.max(2, palette.filter((color) => !color.transparent).length);
  const maxColors = clamp(Number(els.maxColors.value) || 80, 2, paletteColorCount);
  els.maxColors.value = maxColors;
  const strategy = els.colorStrategy.value;
  const options = {
    whiteToEmpty: els.whiteToEmpty.checked,
  };

  const source = sampleImage(state.image, width, height, els.fitMode.value);
  options.emptyMask = options.whiteToEmpty ? buildWhiteBackgroundMask(source.data, width, height) : null;
  const pixels = els.dither.checked
    ? quantizeWithDither(source.data, width, height, maxColors, strategy, options, source.details)
    : quantizeAdaptive(source.data, width, height, maxColors, strategy, options, source.details);

  applyManualOverrides(pixels, width, height);
  state.cells = pixels;
  state.selectedCell = null;
  state.selectedCells = [];
  state.stats = makeStats(pixels);
  drawPattern(pixels, width, height, els.showCodes.checked);
  pulseCanvasWrap();
  renderStats();
  renderReplaceOptions();
  hideCellEditor();

  els.emptyState.hidden = true;
  els.downloadBtn.disabled = false;
  els.copyStats.disabled = false;
  els.replaceBtn.disabled = false;
  els.boardMeta.textContent = `${width} x ${height}`;
  els.colorMeta.textContent = state.stats.length;
  els.beadMeta.textContent = state.cells.filter(Boolean).length;
}

function pulseCanvasWrap() {
  els.canvasWrap.classList.remove("refreshing");
  void els.canvasWrap.offsetWidth;
  els.canvasWrap.classList.add("refreshing");
  clearTimeout(pulseCanvasWrap._timer);
  pulseCanvasWrap._timer = setTimeout(() => els.canvasWrap.classList.remove("refreshing"), 380);
}

function markConfigDirty() {
  if (!state.image) return;
  els.renderBtn.textContent = "应用并生成";
}

function clearConfigDirty() {
  els.renderBtn.textContent = "生成图纸";
}

function setDimensions(width, height, updateInputs = true) {
  state.width = clamp(Math.round(width) || 52, 8, 160);
  state.height = clamp(Math.round(height) || 52, 8, 160);
  state.size = Math.max(state.width, state.height);
  if (updateInputs) {
    els.customWidth.value = state.width;
    els.customHeight.value = state.height;
  } else {
    els.customWidth.value = state.width;
    els.customHeight.value = state.height;
  }
}

function recommendSize(image, quality) {
  const ratio = image.width / image.height;
  const complexity = estimateImageComplexity(image);
  const resolutionScore = estimateImageResolutionScore(image);
  const qualityBias = quality === "small" ? -16 : quality === "large" ? 22 : 0;
  const orientationBoost = Math.abs(1 - ratio) < 0.18 ? 6 : 0;
  const tinySourcePenalty = resolutionScore < 0.18 ? -18 : resolutionScore < 0.28 ? -10 : 0;
  const simpleImagePenalty = complexity < 0.18 ? -8 : complexity < 0.28 ? -4 : 0;
  const base = clamp(
    Math.round(16 + resolutionScore * 58 + complexity * 54 + qualityBias + orientationBoost + tinySourcePenalty + simpleImagePenalty),
    15,
    132
  );
  const longSide = snapSize(base);
  let width;
  let height;

  if (ratio >= 1) {
    width = longSide;
    height = snapSize(longSide / ratio);
  } else {
    height = longSide;
    width = snapSize(longSide * ratio);
  }

  width = clamp(width, 12, 132);
  height = clamp(height, 12, 132);
  const detailLevel = complexity * 0.56 + resolutionScore * 0.44;
  const reason =
    detailLevel < 0.3
      ? "原图较小或细节较少，偏省豆"
      : detailLevel > 0.72
        ? "原图较大且细节丰富，建议大板"
        : detailLevel > 0.5
          ? "原图信息量较多，适合中大板"
          : "原图信息量适中";
  return { width, height, reason };
}

function snapSize(value) {
  const candidates = [15, 20, 25, 30, 36, 42, 52, 60, 64, 72, 78, 90, 104, 120, 132];
  return candidates.reduce((best, item) => (Math.abs(item - value) < Math.abs(best - value) ? item : best), candidates[0]);
}

function estimateImageComplexity(image) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const temp = canvas.getContext("2d", { willReadFrequently: true });
  temp.fillStyle = "#fff";
  temp.fillRect(0, 0, 64, 64);
  temp.drawImage(image, 0, 0, 64, 64);
  const data = temp.getImageData(0, 0, 64, 64).data;
  let edge = 0;
  let color = 0;
  let count = 0;

  for (let y = 1; y < 64; y += 1) {
    for (let x = 1; x < 64; x += 1) {
      const i = (y * 64 + x) * 4;
      const left = (y * 64 + x - 1) * 4;
      const up = ((y - 1) * 64 + x) * 4;
      const luma = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      const lumaLeft = 0.299 * data[left] + 0.587 * data[left + 1] + 0.114 * data[left + 2];
      const lumaUp = 0.299 * data[up] + 0.587 * data[up + 1] + 0.114 * data[up + 2];
      edge += Math.abs(luma - lumaLeft) + Math.abs(luma - lumaUp);
      color += Math.abs(data[i] - data[left]) + Math.abs(data[i + 1] - data[left + 1]) + Math.abs(data[i + 2] - data[left + 2]);
      count += 1;
    }
  }

  return clamp(edge / count / 95 + color / count / 520, 0, 1);
}

function estimateImageResolutionScore(image) {
  const longSide = Math.max(image.width, image.height);
  const shortSide = Math.min(image.width, image.height);
  const area = image.width * image.height;
  const longSideScore = clamp((Math.log2(Math.max(longSide, 16)) - Math.log2(32)) / (Math.log2(2048) - Math.log2(32)), 0, 1);
  const shortSideScore = clamp((Math.log2(Math.max(shortSide, 16)) - Math.log2(24)) / (Math.log2(1536) - Math.log2(24)), 0, 1);
  const areaScore = clamp((Math.log2(Math.max(area, 1024)) - Math.log2(32 * 32)) / (Math.log2(2048 * 2048) - Math.log2(32 * 32)), 0, 1);
  return clamp(longSideScore * 0.45 + shortSideScore * 0.2 + areaScore * 0.35, 0, 1);
}

function sampleImage(image, width, height, fitMode) {
  const longSide = Math.max(width, height);
  const scale = longSide <= 52 ? 8 : longSide <= 78 ? 6 : 5;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const temp = canvas.getContext("2d", { willReadFrequently: true });
  temp.clearRect(0, 0, canvas.width, canvas.height);

  const imageRatio = image.width / image.height;
  let sx = 0;
  let sy = 0;
  let sw = image.width;
  let sh = image.height;
  let dx = 0;
  let dy = 0;
  let dw = canvas.width;
  let dh = canvas.height;

  if (fitMode === "cover") {
    if (imageRatio > 1) {
      sw = image.height;
      sx = (image.width - sw) / 2;
    } else {
      sh = image.width;
      sy = (image.height - sh) / 2;
    }
  } else if (imageRatio > 1) {
    dh = canvas.width / imageRatio;
    dy = (canvas.height - dh) / 2;
  } else {
    dw = canvas.height * imageRatio;
    dx = (canvas.width - dw) / 2;
  }

  temp.imageSmoothingEnabled = true;
  temp.imageSmoothingQuality = "high";
  temp.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
  return downsampleCells(temp.getImageData(0, 0, canvas.width, canvas.height).data, width, height, scale);
}

function downsampleCells(source, width, height, scale) {
  const data = new Uint8ClampedArray(width * height * 4);
  const details = new Array(width * height);
  const sourceWidth = width * scale;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const cellIndex = y * width + x;
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      let darkR = 0;
      let darkG = 0;
      let darkB = 0;
      let darkCount = 0;
      let veryDarkCount = 0;
      let whiteCount = 0;
      let brightWhiteCount = 0;
      let solidCount = 0;

      for (let oy = 0; oy < scale; oy += 1) {
        for (let ox = 0; ox < scale; ox += 1) {
          const sourceIndex = ((y * scale + oy) * sourceWidth + x * scale + ox) * 4;
          const alpha = source[sourceIndex + 3];
          if (alpha < 16) continue;

          const pr = source[sourceIndex];
          const pg = source[sourceIndex + 1];
          const pb = source[sourceIndex + 2];
          const luma = 0.299 * pr + 0.587 * pg + 0.114 * pb;

          r += pr;
          g += pg;
          b += pb;
          a += alpha;
          solidCount += 1;

          if (isNearWhite(pr, pg, pb, alpha)) whiteCount += 1;
          if (isBrightWhite(pr, pg, pb, alpha)) brightWhiteCount += 1;
          if (luma < 118) {
            darkR += pr;
            darkG += pg;
            darkB += pb;
            darkCount += 1;
          }
          if (luma < 70) veryDarkCount += 1;
        }
      }

      const target = cellIndex * 4;
      if (!solidCount) {
        data[target + 3] = 0;
        details[cellIndex] = { darkRatio: 0, veryDarkRatio: 0, whiteRatio: 0, brightWhiteRatio: 0, darkRgb: null };
        continue;
      }

      data[target] = Math.round(r / solidCount);
      data[target + 1] = Math.round(g / solidCount);
      data[target + 2] = Math.round(b / solidCount);
      data[target + 3] = Math.round(a / solidCount);
      details[cellIndex] = {
        darkRatio: darkCount / (scale * scale),
        veryDarkRatio: veryDarkCount / (scale * scale),
        whiteRatio: whiteCount / (scale * scale),
        brightWhiteRatio: brightWhiteCount / (scale * scale),
        darkRgb: darkCount
          ? [Math.round(darkR / darkCount), Math.round(darkG / darkCount), Math.round(darkB / darkCount)]
          : null,
      };
    }
  }

  return { data, details };
}

function quantizeSimple(data, width, height, maxColors, strategy, options, details) {
  const initial = [];
  for (let i = 0; i < data.length; i += 4) {
    const pixelIndex = i / 4;
    if (isEmptyPixel(data, i, pixelIndex, options)) {
      initial.push(null);
      continue;
    }
    const rgb = blendAlpha([data[i], data[i + 1], data[i + 2]], data[i + 3]);
    initial.push(pickColor(rgb, strategy, details[pixelIndex]));
  }
  return limitPalette(initial, width, height, maxColors, false);
}

function quantizeAdaptive(data, width, height, maxColors, strategy, options, details) {
  if (strategy === "distance") return quantizeSimple(data, width, height, maxColors, strategy, options, details);

  const pixels = [];
  const locked = new Array(width * height).fill(null);

  for (let i = 0; i < data.length; i += 4) {
    const pixelIndex = i / 4;
    if (isEmptyPixel(data, i, pixelIndex, options)) continue;

    const rgb = blendAlpha([data[i], data[i + 1], data[i + 2]], data[i + 3]);
    const lockedColor = pickLockedColor(rgb, details[pixelIndex], strategy);
    if (lockedColor) {
      locked[pixelIndex] = lockedColor;
      continue;
    }

    pixels.push({
      index: pixelIndex,
      rgb,
      lab: rgbToLab(rgb),
      profile: getColorProfile(rgb),
    });
  }

  const lockedColorCount = new Set(locked.filter(Boolean).map((color) => color.code)).size;
  const clusteringScale =
    strategy === "landscape" ? 0.68 : strategy === "animal" ? 0.6 : strategy === "graphic" ? 0.48 : 0.55;
  const clusterCount = Math.min(
    Math.max(1, maxColors - lockedColorCount),
    Math.max(8, Math.min(42, Math.round(Math.sqrt(pixels.length) * clusteringScale))),
  );
  const clusters = makeAdaptiveClusters(pixels, clusterCount);
  const mapped = clusters.map((cluster) => mapClusterToBead(cluster, strategy));
  const result = new Array(width * height).fill(null);

  locked.forEach((color, index) => {
    if (color) result[index] = color;
  });

  pixels.forEach((pixel) => {
    const cluster = clusters[pixel.clusterIndex];
    result[pixel.index] = mapped[cluster.mappedIndex];
  });

  return limitPalette(result, width, height, maxColors, true);
}

function pickLockedColor(rgb, detail, strategy) {
  const lineColor = getLinePreserveColor(detail, strategy);
  if (lineColor) return lineColor;

  const profile = getColorProfile(rgb);
  if (profile.v >= 0.92 && profile.s <= 0.12) {
    return findPaletteAnchor((color) => color.profile.v >= 0.9 && color.profile.s <= 0.12, rgb);
  }
  if (profile.v <= 0.14 && profile.s <= 0.35) {
    return findPaletteAnchor((color) => color.profile.v <= 0.14 && color.profile.s <= 0.24, rgb);
  }
  if ((strategy === "graphic" || strategy === "animal") && profile.luma <= 34 && profile.s <= 0.5) {
    return findPaletteAnchor((color) => color.profile.v <= 0.18 && color.profile.s <= 0.28, rgb);
  }
  return null;
}

function makeAdaptiveClusters(pixels, clusterCount) {
  if (!pixels.length) return [];

  const centroids = seedCentroids(pixels, clusterCount);
  for (let iteration = 0; iteration < 8; iteration += 1) {
    const sums = centroids.map(() => ({ l: 0, a: 0, b: 0, count: 0 }));

    pixels.forEach((pixel) => {
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      centroids.forEach((centroid, index) => {
        const distance = colorDistance(pixel.lab, centroid);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });
      pixel.clusterIndex = bestIndex;
      sums[bestIndex].l += pixel.lab[0];
      sums[bestIndex].a += pixel.lab[1];
      sums[bestIndex].b += pixel.lab[2];
      sums[bestIndex].count += 1;
    });

    sums.forEach((sum, index) => {
      if (!sum.count) return;
      centroids[index] = [sum.l / sum.count, sum.a / sum.count, sum.b / sum.count];
    });
  }

  const clusters = centroids.map((centroid, index) => ({
    centroid,
    index,
    pixels: [],
    mappedIndex: index,
  }));

  pixels.forEach((pixel) => {
    clusters[pixel.clusterIndex].pixels.push(pixel);
  });

  return clusters.filter((cluster) => cluster.pixels.length);
}

function seedCentroids(pixels, clusterCount) {
  const sorted = [...pixels].sort((a, b) => a.lab[0] - b.lab[0]);
  const centroids = [];
  for (let i = 0; i < clusterCount; i += 1) {
    const position = Math.round((i / Math.max(1, clusterCount - 1)) * (sorted.length - 1));
    centroids.push([...sorted[position].lab]);
  }
  return centroids;
}

function mapClusterToBead(cluster, strategy) {
  const rgb = labToRgb(cluster.centroid);
  const profile = getColorProfile(rgb);
  const direct = getClusterSemanticColor(profile, strategy);
  if (direct) return direct;
  const candidates = getHueCandidates(profile, strategy);
  const mapped = findNearestWithBias(rgb, candidates, profile, strategy);
  cluster.mappedIndex = cluster.index;
  return mapped;
}

function getClusterSemanticColor(profile, strategy) {
  if (strategy === "portrait") {
    if (isRedHue(profile)) {
      return findPaletteAnchor(
        (color) => isHueNear(color.profile.h, 0, 24) && color.profile.s >= 0.28 && color.profile.v <= 0.76,
        profileToRgb(profile),
      );
    }
    if (isSkinHue(profile) && profile.v > 0.68 && profile.s < 0.45) {
      return findPaletteAnchor((color) => isSkinLikeColor(color) && color.profile.v >= 0.6, profileToRgb(profile));
    }
  }
  if (strategy === "landscape") {
    if (profile.h >= 180 && profile.h <= 230 && profile.v > 0.62 && profile.s > 0.14) {
      return findPaletteAnchor((color) => isBlueLikeColor(color) && color.profile.v >= 0.5, profileToRgb(profile));
    }
    if (profile.h >= 82 && profile.h <= 155 && profile.s > 0.2) {
      return findPaletteAnchor((color) => isGreenLikeColor(color), profileToRgb(profile));
    }
  }
  if (strategy === "graphic") {
    if (profile.s > 0.56 && profile.v > 0.38) {
      return findPaletteAnchor((color) => isVividColor(color) && hueDistance(color.profile.h, profile.h) <= 20, profileToRgb(profile));
    }
  }
  return null;
}

function quantizeWithDither(data, width, height, maxColors, strategy, options, details) {
  const working = [];
  for (let i = 0; i < data.length; i += 4) {
    const pixelIndex = i / 4;
    working.push(isEmptyPixel(data, i, pixelIndex, options) ? null : blendAlpha([data[i], data[i + 1], data[i + 2]], data[i + 3]).map(Number));
  }

  const result = new Array(width * height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = y * width + x;
      if (!working[index]) {
        result[index] = null;
        continue;
      }
      const chosen = pickColor(working[index], strategy, details[index]);
      result[index] = chosen;
      const error = [
        working[index][0] - chosen.rgb[0],
        working[index][1] - chosen.rgb[1],
        working[index][2] - chosen.rgb[2],
      ];
      spreadError(working, width, height, x + 1, y, error, 7 / 16);
      spreadError(working, width, height, x - 1, y + 1, error, 3 / 16);
      spreadError(working, width, height, x, y + 1, error, 5 / 16);
      spreadError(working, width, height, x + 1, y + 1, error, 1 / 16);
    }
  }
  return limitPalette(result, width, height, maxColors, true);
}

function limitPalette(cells, width, height, maxColors, alreadyDithered) {
  const stats = makeStats(cells);
  if (stats.length <= maxColors) return cells;

  const allowed = stats.slice(0, maxColors).map((item) => item.color);
  if (!alreadyDithered) {
    return cells.map((cell) => (cell ? findNearest(cell.rgb, allowed) : null));
  }

  return cells.map((cell) => (!cell || allowed.includes(cell) ? cell : findNearest(cell.rgb, allowed)));
}

function spreadError(working, width, height, x, y, error, factor) {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const index = y * width + x;
  if (!working[index]) return;
  for (let channel = 0; channel < 3; channel += 1) {
    working[index][channel] = clamp(working[index][channel] + error[channel] * factor, 0, 255);
  }
}

function isEmptyPixel(data, index, pixelIndex, options) {
  const alpha = data[index + 3];
  if (alpha < 32) return true;
  if (!options.emptyMask) return false;
  return options.emptyMask[pixelIndex];
}

function buildWhiteBackgroundMask(data, width, height) {
  const white = new Uint8Array(width * height);
  const mask = new Uint8Array(width * height);
  const queue = [];

  for (let index = 0; index < width * height; index += 1) {
    const offset = index * 4;
    white[index] = isNearWhite(data[offset], data[offset + 1], data[offset + 2], data[offset + 3]) ? 1 : 0;
  }

  for (let i = 0; i < width; i += 1) {
    pushWhite(queue, mask, white, i);
    pushWhite(queue, mask, white, (height - 1) * width + i);
    pushWhite(queue, mask, white, i * width);
    pushWhite(queue, mask, white, i * width + width - 1);
  }

  while (queue.length) {
    const index = queue.shift();
    const x = index % width;
    const y = Math.floor(index / width);
    if (x > 0) pushWhite(queue, mask, white, index - 1);
    if (x < width - 1) pushWhite(queue, mask, white, index + 1);
    if (y > 0) pushWhite(queue, mask, white, index - width);
    if (y < height - 1) pushWhite(queue, mask, white, index + width);
  }

  return mask;
}

function pushWhite(queue, mask, white, index) {
  if (!white[index] || mask[index]) return;
  mask[index] = 1;
  queue.push(index);
}

function isNearWhite(r, g, b, alpha) {
  if (alpha < 32) return true;
  return r > 244 && g > 244 && b > 244 && Math.max(r, g, b) - Math.min(r, g, b) < 12;
}

function isBrightWhite(r, g, b, alpha) {
  if (alpha < 32) return false;
  return r > 248 && g > 248 && b > 248 && Math.max(r, g, b) - Math.min(r, g, b) < 8;
}

function drawPattern(cells, width, height, showCodes) {
  const longSide = Math.max(width, height);
  const cell = longSide <= 52 ? 26 : longSide <= 78 ? 20 : 16;
  const margin = 34;
  const legendHeight = 46;
  const canvasWidth = margin * 2 + width * cell;
  const canvasHeight = margin * 2 + legendHeight + height * cell;
  els.canvas.width = canvasWidth;
  els.canvas.height = canvasHeight;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  ctx.fillStyle = "#1d1d1b";
  ctx.font = "700 18px Microsoft YaHei, sans-serif";
  ctx.fillText(`${width} x ${height} 拼豆图纸`, margin, 28);
  ctx.font = "12px Microsoft YaHei, sans-serif";
  ctx.fillStyle = "#696760";
  ctx.fillText("Grid: solid every 10, dashed every 5", margin + 150, 28);

  const startX = margin;
  const startY = margin + legendHeight;
  state.gridLayout = { startX, startY, cell, width, height };

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const item = cells[y * width + x];
      if (!item) continue;

      if (!item.transparent) {
        ctx.fillStyle = item.hex;
        ctx.fillRect(startX + x * cell, startY + y * cell, cell, cell);
      }
      if (showCodes && cell >= 16) {
        const label = getCellCodeLabel(item, currentPaletteEntry());
        const fontSize = Math.max(7, Math.min(10, cell * 0.4));
        const fill = item.transparent ? "#111111" : contrastText(item.rgb);
        const stroke = fill === "#ffffff" ? "rgba(0,0,0,0.72)" : "rgba(255,255,255,0.88)";
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = Math.max(1.25, fontSize * 0.18);
        ctx.font = `800 ${fontSize}px Inter, Arial, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.save();
        ctx.beginPath();
        ctx.rect(startX + x * cell + 1, startY + y * cell + 1, cell - 2, cell - 2);
        ctx.clip();
        ctx.strokeText(label, startX + x * cell + cell / 2, startY + y * cell + cell / 2, cell - 2);
        ctx.fillText(label, startX + x * cell + cell / 2, startY + y * cell + cell / 2, cell - 2);
        ctx.restore();
      }
    }
  }

  drawGrid(startX, startY, width, height, cell);
  drawSelectedCell();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  setZoom(state.zoom);
}

function drawGrid(startX, startY, width, height, cell) {
  const max = Math.max(width, height);
  for (let i = 0; i <= max; i += 1) {
    const isTen = i % 10 === 0;
    const isFive = i % 5 === 0;
    ctx.beginPath();
    ctx.setLineDash(isTen || !isFive ? [] : [4, 4]);
    ctx.lineWidth = isTen ? 2 : 1;
    ctx.strokeStyle = isTen ? "rgba(0,0,0,0.88)" : isFive ? "rgba(0,0,0,0.58)" : "rgba(0,0,0,0.24)";
    ctx.moveTo(startX + i * cell, startY);
    ctx.lineTo(startX + i * cell, startY + height * cell);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(startX, startY + i * cell);
    ctx.lineTo(startX + width * cell, startY + i * cell);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}

function drawSelectedCell() {
  if (!state.gridLayout || !state.selectedCells.length) return;
  const { startX, startY, cell } = state.gridLayout;
  const primaryIndex = state.selectedCell?.index ?? -1;

  state.selectedCells.forEach((index) => {
    const x = index % state.width;
    const y = Math.floor(index / state.width);
    const isPrimary = index === primaryIndex;
    ctx.save();
    ctx.setLineDash([]);
    ctx.lineWidth = Math.max(isPrimary ? 2.6 : 1.8, cell * (isPrimary ? 0.16 : 0.11));
    ctx.strokeStyle = isPrimary ? "#d84d2f" : "#f0a03a";
    if (!isPrimary) {
      ctx.fillStyle = "rgba(240, 160, 58, 0.12)";
      ctx.fillRect(startX + x * cell + 1, startY + y * cell + 1, cell - 2, cell - 2);
    }
    ctx.strokeRect(startX + x * cell + 1, startY + y * cell + 1, cell - 2, cell - 2);
    ctx.restore();
  });
}

function drawEmpty() {
  els.canvas.width = 900;
  els.canvas.height = 900;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, els.canvas.width, els.canvas.height);
  els.emptyState.hidden = false;
  els.downloadBtn.disabled = true;
  els.copyStats.disabled = true;
  els.replaceBtn.disabled = true;
}

function renderStats() {
  els.statsList.innerHTML = "";
  const fragment = document.createDocumentFragment();
  const paletteEntry = currentPaletteEntry();
  state.stats.forEach(({ color, count }) => {
    const item = document.createElement("div");
    item.className = "stat";
    item.innerHTML = `
      <span class="swatch" style="background:${color.hex}"></span>
      <strong>${getColorLabel(color, paletteEntry)}</strong>
      <span>${count} 颗</span>
    `;
    fragment.appendChild(item);
  });
  els.statsList.appendChild(fragment);
}

function renderReplaceOptions() {
  const currentFrom = els.replaceFrom.value;
  const currentTo = els.replaceTo.value;
  const paletteEntry = currentPaletteEntry();
  els.replaceFrom.innerHTML = "";
  els.replaceTo.innerHTML = "";

  state.stats.forEach(({ color, count }) => {
    const option = document.createElement("option");
    option.value = color.code;
    option.textContent = `${getColorLabel(color, paletteEntry)} (${count})`;
    els.replaceFrom.appendChild(option);
  });

  palette.forEach((color) => {
    const option = document.createElement("option");
    option.value = color.code;
    option.textContent = getColorLabel(color, paletteEntry);
    els.replaceTo.appendChild(option);
  });

  if (currentFrom && [...els.replaceFrom.options].some((option) => option.value === currentFrom)) {
    els.replaceFrom.value = currentFrom;
  }
  if (currentTo && [...els.replaceTo.options].some((option) => option.value === currentTo)) {
    els.replaceTo.value = currentTo;
  }
}

function replaceColor() {
  const from = els.replaceFrom.value;
  const to = els.replaceTo.value;
  if (!from || !to || from === to) return;

  const target = getColor(to);
  const changed = [];
  state.cells = state.cells.map((color, index) => {
    if (color?.code !== from) return color;
    changed.push({ index, color: target });
    return target;
  });
  persistManualOverrides(changed, state.width, state.height);
  state.stats = makeStats(state.cells);
  drawPattern(state.cells, state.width, state.height, els.showCodes.checked);
  pulseCanvasWrap();
  renderStats();
  renderReplaceOptions();
  els.colorMeta.textContent = state.stats.length;
  els.beadMeta.textContent = state.cells.filter(Boolean).length;
}

function selectCellFromCanvas(event) {
  if (!state.gridLayout || !state.cells.length || event.button !== 0) return;
  const scaleX = els.canvas.width / els.canvas.clientWidth;
  const scaleY = els.canvas.height / els.canvas.clientHeight;
  const canvasX = event.offsetX * scaleX;
  const canvasY = event.offsetY * scaleY;
  const { startX, startY, cell, width, height } = state.gridLayout;
  const x = Math.floor((canvasX - startX) / cell);
  const y = Math.floor((canvasY - startY) / cell);

  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const index = y * width + x;
  if (event.ctrlKey) {
    toggleSelectedCell(index, x, y);
  } else {
    state.selectedCells = [index];
    state.selectedCell = { x, y, index };
  }

  if (!state.selectedCell) {
    drawPattern(state.cells, state.width, state.height, els.showCodes.checked);
    hideCellEditor();
    return;
  }

  const current = state.cells[state.selectedCell.index];
  state.selectedGroup = current?.group || state.selectedGroup || "A";
  drawPattern(state.cells, state.width, state.height, els.showCodes.checked);
  renderCellEditor();
}

function renderCellEditor() {
  if (!state.selectedCell || !state.selectedCells.length) {
    hideCellEditor();
    return;
  }

  const current = state.cells[state.selectedCell.index];
  els.cellEditor.hidden = false;
  const multiText = state.selectedCells.length > 1 ? `，已选 ${state.selectedCells.length} 格` : "";
  const sizeText = els.regionMode.checked ? `，连片影响 ${getEditIndexes().length} 格` : "";
  els.selectedCellInfo.textContent = `第 ${state.selectedCell.x + 1} 列，第 ${state.selectedCell.y + 1} 行，当前 ${current?.code || "空格"}${multiText}${sizeText}`;
  renderGroupPicker();
  renderColorPicker();
}

function hideCellEditor() {
  els.cellEditor.hidden = true;
}

function renderGroupPicker() {
  els.groupPicker.innerHTML = "";
  const paletteEntry = currentPaletteEntry();
  getPaletteGroups().forEach((group) => {
    const colors = palette.filter((color) => color.group === group);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `palette-choice${group === state.selectedGroup ? " active" : ""}`;
    button.innerHTML = `<span class="palette-chip" style="background:${groupGradient(colors)}"></span><span>${groupLabel(group, paletteEntry)}</span>`;
    button.addEventListener("click", () => {
      state.selectedGroup = group;
      renderGroupPicker();
      renderColorPicker();
    });
    els.groupPicker.appendChild(button);
  });
}

function groupLabel(group, paletteEntry = currentPaletteEntry()) {
  if (!paletteEntry) return group;
  if (paletteEntry.id.startsWith("perler-")) {
    const map = { A: "Yellow", B: "Green", C: "Blue", D: "Purple", E: "Pink", F: "Red", G: "Earth", H: "Neutral", M: "Mix" };
    return map[group] || group;
  }
  if (paletteEntry.id.startsWith("hama-")) {
    const map = { H: "Hama" };
    return map[group] || group;
  }
  if (paletteEntry.id.startsWith("artkal-")) {
    return group;
  }
  return group;
}

function renderColorPicker() {
  els.colorPicker.innerHTML = "";
  const currentCode = state.cells[state.selectedCell.index]?.code;
  const paletteEntry = currentPaletteEntry();
  palette
    .filter((color) => color.group === state.selectedGroup)
    .forEach((color) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `palette-choice${color.code === currentCode ? " active" : ""}`;
      button.innerHTML = `<span class="palette-chip ${color.transparent ? "empty-chip" : ""}" style="background:${color.transparent ? "transparent" : color.hex}"></span><span>${getColorLabel(color, paletteEntry)}</span>`;
      button.addEventListener("click", () => setSelectedCellColor(color));
      els.colorPicker.appendChild(button);
    });
}

function groupGradient(colors) {
  if (!colors.length) return "#fff";
  const first = colors[0].hex;
  const middle = colors[Math.floor(colors.length / 2)].hex;
  const last = colors[colors.length - 1].hex;
  return `linear-gradient(135deg, ${first} 0%, ${middle} 50%, ${last} 100%)`;
}

function setSelectedCellColor(color) {
  if (!state.selectedCell) return;
  const indexes = getEditIndexes();
  const changed = [];
  indexes.forEach((index) => {
    state.cells[index] = color;
    changed.push({ index, color });
  });
  persistManualOverrides(changed, state.width, state.height);
  state.stats = makeStats(state.cells);
  drawPattern(state.cells, state.width, state.height, els.showCodes.checked);
  pulseCanvasWrap();
  renderStats();
  renderReplaceOptions();
  renderCellEditor();
  els.colorMeta.textContent = state.stats.length;
  els.beadMeta.textContent = state.cells.filter(Boolean).length;
}

function clearSelectedCell() {
  if (!state.selectedCell) return;
  const indexes = getEditIndexes();
  const changed = [];
  indexes.forEach((index) => {
    state.cells[index] = null;
    changed.push({ index, color: null });
  });
  persistManualOverrides(changed, state.width, state.height);
  state.stats = makeStats(state.cells);
  drawPattern(state.cells, state.width, state.height, els.showCodes.checked);
  pulseCanvasWrap();
  renderStats();
  renderReplaceOptions();
  renderCellEditor();
  els.colorMeta.textContent = state.stats.length;
  els.beadMeta.textContent = state.cells.filter(Boolean).length;
}

function renderAutoSizeForCurrentImage() {
  if (!state.image || state.sizeMode !== "auto") return;
  const recommendation = recommendSize(state.image, els.autoQuality.value);
  setDimensions(recommendation.width, recommendation.height, false);
  els.autoHint.textContent = `自动推荐：${recommendation.width} x ${recommendation.height}，${recommendation.reason}`;
}

function getEditIndexes() {
  if (!state.selectedCells.length) return [];
  if (!els.regionMode.checked) return [...state.selectedCells];
  const expanded = new Set();
  state.selectedCells.forEach((index) => {
    getConnectedRegion(index).forEach((cellIndex) => expanded.add(cellIndex));
  });
  return [...expanded];
}

function toggleSelectedCell(index, x, y) {
  const next = new Set(state.selectedCells);
  if (next.has(index)) {
    next.delete(index);
  } else {
    next.add(index);
  }
  state.selectedCells = [...next];

  if (!state.selectedCells.length) {
    state.selectedCell = null;
    return;
  }

  if (next.has(index)) {
    state.selectedCell = { x, y, index };
    return;
  }

  const fallbackIndex = state.selectedCells[state.selectedCells.length - 1];
  state.selectedCell = {
    x: fallbackIndex % state.width,
    y: Math.floor(fallbackIndex / state.width),
    index: fallbackIndex,
  };
}

function resetManualOverrides() {
  state.manualOverrides = [];
}

function applyManualOverrides(cells, width, height) {
  if (!state.manualOverrides.length) return;
  state.manualOverrides.forEach((override) => {
    const index = mapOverrideToIndex(override, width, height);
    if (index < 0 || index >= cells.length) return;
    if (override.transparent) {
      cells[index] = null;
      return;
    }
    const exact = findColorByCode(override.code);
    cells[index] = exact || findNearest(override.rgb, palette);
  });
}

function persistManualOverrides(changes, width, height) {
  if (!changes.length) return;
  const touched = new Set(changes.map(({ index }) => index));
  state.manualOverrides = state.manualOverrides.filter((override) => !touched.has(mapOverrideToIndex(override, width, height)));
  changes.forEach(({ index, color }) => {
    state.manualOverrides.push(createManualOverride(index, width, height, color));
  });
}

function createManualOverride(index, width, height, color) {
  const x = index % width;
  const y = Math.floor(index / width);
  return {
    nx: (x + 0.5) / width,
    ny: (y + 0.5) / height,
    code: color?.code || null,
    rgb: color?.rgb ? [...color.rgb] : null,
    transparent: !color || color.transparent,
  };
}

function mapOverrideToIndex(override, width, height) {
  const x = clamp(Math.floor(override.nx * width), 0, width - 1);
  const y = clamp(Math.floor(override.ny * height), 0, height - 1);
  return y * width + x;
}

function getConnectedRegion(startIndex) {
  const targetCode = state.cells[startIndex]?.code || null;
  const width = state.width;
  const height = state.height;
  const visited = new Uint8Array(width * height);
  const result = [];
  const queue = [startIndex];
  visited[startIndex] = 1;

  while (queue.length) {
    const index = queue.shift();
    const code = state.cells[index]?.code || null;
    if (code !== targetCode) continue;
    result.push(index);

    const x = index % width;
    const y = Math.floor(index / width);
    const neighbors = [];
    if (x > 0) neighbors.push(index - 1);
    if (x < width - 1) neighbors.push(index + 1);
    if (y > 0) neighbors.push(index - width);
    if (y < height - 1) neighbors.push(index + width);

    neighbors.forEach((neighbor) => {
      if (!visited[neighbor]) {
        visited[neighbor] = 1;
        queue.push(neighbor);
      }
    });
  }

  return result;
}

function makeStats(cells) {
  const map = new Map();
  cells.forEach((color) => {
    if (!color) return;
    const current = map.get(color.code) || { color, count: 0 };
    current.count += 1;
    map.set(color.code, current);
  });
  return [...map.values()].sort((a, b) => b.count - a.count || a.color.code.localeCompare(b.color.code));
}

function downloadPattern() {
  const link = document.createElement("a");
  const name = state.fileName ? state.fileName.replace(/\.[^.]+$/, "") : "pindou";
  link.download = `${name}-${state.width}x${state.height}.png`;
  link.href = buildDownloadCanvas().toDataURL("image/png");
  link.click();
}

function buildDownloadCanvas() {
  const exportScale = 2;
  const padding = 28;
  const gap = 18;
  const chipHeight = 34;
  const chipGap = 8;
  const minChipWidth = 112;
  const columns = Math.max(1, Math.floor((els.canvas.width - padding * 2 + chipGap) / (minChipWidth + chipGap)));
  const chipWidth = Math.floor((els.canvas.width - padding * 2 - chipGap * (columns - 1)) / columns);
  const rows = Math.ceil(state.stats.length / columns);
  const legendHeight = state.stats.length ? 54 + rows * (chipHeight + chipGap) : 0;
  const output = document.createElement("canvas");
  output.width = els.canvas.width * exportScale;
  output.height = (els.canvas.height + gap + legendHeight + padding) * exportScale;
  const out = output.getContext("2d");
  out.scale(exportScale, exportScale);
  out.imageSmoothingEnabled = true;
  out.imageSmoothingQuality = "high";

  out.fillStyle = "#ffffff";
  out.fillRect(0, 0, output.width / exportScale, output.height / exportScale);
  out.drawImage(els.canvas, 0, 0);

  if (!state.stats.length) return output;

  const top = els.canvas.height + gap;
  out.fillStyle = "#1d1d1b";
  out.font = "700 18px Microsoft YaHei, sans-serif";
  out.fillText("用色统计", padding, top + 24);
  out.font = "12px Microsoft YaHei, sans-serif";
  out.fillStyle = "#696760";
  out.fillText(`共 ${state.stats.length} 色，${state.cells.filter(Boolean).length} 颗`, padding + 90, top + 24);

  state.stats.forEach(({ color, count }, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    const x = padding + col * (chipWidth + chipGap);
    const y = top + 42 + row * (chipHeight + chipGap);
    drawLegendChip(out, x, y, chipWidth, chipHeight, color, count);
  });

  return output;
}

function drawLegendChip(out, x, y, width, height, color, count) {
  out.save();
  out.fillStyle = "#fffdf9";
  out.strokeStyle = "#d6d0c6";
  roundRect(out, x, y, width, height, 6);
  out.fill();
  out.stroke();

  const swatchSize = 20;
  const swatchX = x + 8;
  const swatchY = y + (height - swatchSize) / 2;
  if (color.transparent) {
    drawChecker(out, swatchX, swatchY, swatchSize, swatchSize);
  } else {
    out.fillStyle = color.hex;
    roundRect(out, swatchX, swatchY, swatchSize, swatchSize, 4);
    out.fill();
  }
  out.strokeStyle = "rgba(0,0,0,0.24)";
  roundRect(out, swatchX, swatchY, swatchSize, swatchSize, 4);
  out.stroke();

  out.fillStyle = "#1d1d1b";
  out.font = "700 12px Arial, sans-serif";
  out.fillText(getColorLabel(color, currentPaletteEntry()), x + 36, y + 21);
  out.font = "12px Microsoft YaHei, sans-serif";
  out.fillStyle = "#696760";
  out.textAlign = "right";
  out.fillText(`${count} 颗`, x + width - 10, y + 21);
  out.textAlign = "left";
  out.restore();
}

function drawChecker(out, x, y, width, height) {
  const size = 5;
  for (let yy = 0; yy < height; yy += size) {
    for (let xx = 0; xx < width; xx += size) {
      out.fillStyle = (xx / size + yy / size) % 2 === 0 ? "#ffffff" : "#dddddd";
      out.fillRect(x + xx, y + yy, size, size);
    }
  }
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

async function copyStats() {
  const activePalette = currentPaletteEntry();
  const text = state.stats.map(({ color, count }) => `${getColorLabel(color, activePalette)}: ${count}`).join("\n");
  await navigator.clipboard.writeText(text);
  els.copyStats.textContent = "已复制";
  setTimeout(() => {
    els.copyStats.textContent = "复制清单";
  }, 1200);
}

function setZoom(value) {
  state.zoom = Number(value.toFixed(2));
  els.canvas.style.width = `${Math.round(els.canvas.width * state.zoom)}px`;
  els.canvas.style.height = `${Math.round(els.canvas.height * state.zoom)}px`;
  els.zoomText.textContent = `${Math.round(state.zoom * 100)}%`;
}

function handleCanvasWheel(event) {
  if (!event.ctrlKey || !els.canvasWrap.contains(event.target)) return;
  event.preventDefault();
  const delta = event.deltaY < 0 ? 0.12 : -0.12;
  setZoom(clamp(state.zoom + delta, 0.45, 2.5));
}

function findNearest(rgb, candidates) {
  const lab = rgbToLab(rgb);
  const usable = candidates.filter((color) => !color.transparent);
  let best = usable[0];
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const color of usable) {
    const distance = colorDistance(lab, color.lab);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = color;
    }
  }
  return best;
}

function colorDistance(a, b) {
  return ciede2000(a, b);
}

function ciede2000(a, b) {
  const [l1, a1, b1] = a;
  const [l2, a2, b2] = b;
  const avgLp = (l1 + l2) / 2;
  const c1 = Math.sqrt(a1 ** 2 + b1 ** 2);
  const c2 = Math.sqrt(a2 ** 2 + b2 ** 2);
  const avgC = (c1 + c2) / 2;
  const g = 0.5 * (1 - Math.sqrt((avgC ** 7) / (avgC ** 7 + 25 ** 7)));
  const a1p = (1 + g) * a1;
  const a2p = (1 + g) * a2;
  const c1p = Math.sqrt(a1p ** 2 + b1 ** 2);
  const c2p = Math.sqrt(a2p ** 2 + b2 ** 2);
  const avgCp = (c1p + c2p) / 2;
  const h1p = Math.atan2(b1, a1p);
  const h2p = Math.atan2(b2, a2p);
  const h1pd = h1p >= 0 ? radiansToDegrees(h1p) : radiansToDegrees(h1p) + 360;
  const h2pd = h2p >= 0 ? radiansToDegrees(h2p) : radiansToDegrees(h2p) + 360;

  const deltaLp = l2 - l1;
  const deltaCp = c2p - c1p;
  let deltaHp = 0;
  if (c1p * c2p !== 0) {
    if (Math.abs(h2pd - h1pd) <= 180) deltaHp = h2pd - h1pd;
    else if (h2pd <= h1pd) deltaHp = h2pd - h1pd + 360;
    else deltaHp = h2pd - h1pd - 360;
  }

  const deltaBigHp = 2 * Math.sqrt(c1p * c2p) * Math.sin(degreesToRadians(deltaHp / 2));
  const avgHp = averageHueDegrees(h1pd, h2pd, c1p, c2p);
  const t =
    1 -
    0.17 * Math.cos(degreesToRadians(avgHp - 30)) +
    0.24 * Math.cos(degreesToRadians(2 * avgHp)) +
    0.32 * Math.cos(degreesToRadians(3 * avgHp + 6)) -
    0.2 * Math.cos(degreesToRadians(4 * avgHp - 63));
  const deltaTheta = 30 * Math.exp(-(((avgHp - 275) / 25) ** 2));
  const rc = 2 * Math.sqrt((avgCp ** 7) / (avgCp ** 7 + 25 ** 7));
  const sl = 1 + (0.015 * ((avgLp - 50) ** 2)) / Math.sqrt(20 + ((avgLp - 50) ** 2));
  const sc = 1 + 0.045 * avgCp;
  const sh = 1 + 0.015 * avgCp * t;
  const rt = -Math.sin(degreesToRadians(2 * deltaTheta)) * rc;

  return Math.sqrt(
    (deltaLp / sl) ** 2 +
      (deltaCp / sc) ** 2 +
      (deltaBigHp / sh) ** 2 +
      rt * (deltaCp / sc) * (deltaBigHp / sh),
  );
}

function averageHueDegrees(h1, h2, c1, c2) {
  if (c1 * c2 === 0) return h1 + h2;
  if (Math.abs(h1 - h2) <= 180) return (h1 + h2) / 2;
  if (h1 + h2 < 360) return (h1 + h2 + 360) / 2;
  return (h1 + h2 - 360) / 2;
}

function degreesToRadians(value) {
  return (value * Math.PI) / 180;
}

function radiansToDegrees(value) {
  return (value * 180) / Math.PI;
}

function blendAlpha(rgb, alpha) {
  const a = alpha / 255;
  return rgb.map((value) => Math.round(value * a + 255 * (1 - a)));
}

function contrastText(rgb) {
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return luminance > 0.62 ? "#111111" : "#ffffff";
}

function getColorProfile(rgb) {
  const [r, g, b] = rgb.map((value) => value / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;

  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }

  return {
    h,
    s: max === 0 ? 0 : delta / max,
    v: max,
    luma: 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2],
  };
}

function hexToRgb(hex) {
  const raw = hex.replace("#", "");
  return [0, 2, 4].map((start) => parseInt(raw.slice(start, start + 2), 16));
}

function mixHex(a, b, t) {
  const ar = hexToRgb(a);
  const br = hexToRgb(b);
  const mixed = ar.map((value, index) => Math.round(value + (br[index] - value) * t));
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHex(rgb) {
  return `#${rgb.map((value) => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
}

function rgbToLab(rgb) {
  let [r, g, b] = rgb.map((value) => {
    const normalized = value / 255;
    return normalized > 0.04045 ? ((normalized + 0.055) / 1.055) ** 2.4 : normalized / 12.92;
  });

  r *= 100;
  g *= 100;
  b *= 100;

  let x = r * 0.4124 + g * 0.3576 + b * 0.1805;
  let y = r * 0.2126 + g * 0.7152 + b * 0.0722;
  let z = r * 0.0193 + g * 0.1192 + b * 0.9505;

  x /= 95.047;
  y /= 100;
  z /= 108.883;

  const fx = labPivot(x);
  const fy = labPivot(y);
  const fz = labPivot(z);

  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

function labToRgb(lab) {
  const [l, a, b] = lab;
  const fy = (l + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;

  let x = inverseLabPivot(fx) * 95.047;
  let y = inverseLabPivot(fy) * 100;
  let z = inverseLabPivot(fz) * 108.883;

  x /= 100;
  y /= 100;
  z /= 100;

  let r = x * 3.2406 + y * -1.5372 + z * -0.4986;
  let g = x * -0.9689 + y * 1.8758 + z * 0.0415;
  let blue = x * 0.0557 + y * -0.204 + z * 1.057;

  return [r, g, blue].map((value) => {
    const corrected = value > 0.0031308 ? 1.055 * value ** (1 / 2.4) - 0.055 : 12.92 * value;
    return Math.round(clamp(corrected * 255, 0, 255));
  });
}

function labPivot(value) {
  return value > 0.008856 ? value ** (1 / 3) : 7.787 * value + 16 / 116;
}

function inverseLabPivot(value) {
  return value ** 3 > 0.008856 ? value ** 3 : (value - 16 / 116) / 7.787;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function pickColor(rgb, strategy, detail) {
  if (strategy === "distance") return findNearest(rgb, palette);
  return findNearestSmart(rgb, detail, strategy);
}

function findNearestSmart(rgb, detail, strategy) {
  const lineColor = getLinePreserveColor(detail, strategy);
  if (lineColor) return lineColor;

  const profile = getColorProfile(rgb);
  const pinned = getPinnedSemanticColor(profile, strategy);
  if (pinned) return pinned;

  const candidates = getHueCandidates(profile, strategy);
  return findNearestWithBias(rgb, candidates, profile, strategy);
}

function getLinePreserveColor(detail, strategy) {
  if (!detail?.darkRgb) return null;
  if (detail.veryDarkRatio >= 0.18 && detail.brightWhiteRatio >= 0.025 && detail.whiteRatio <= 0.28) {
    return findPaletteAnchor((color) => color.profile.v >= 0.92 && color.profile.s <= 0.12, detail.darkRgb);
  }
  const darkThreshold = strategy === "graphic" ? 0.03 : strategy === "landscape" ? 0.06 : 0.045;
  if (detail.darkRatio < darkThreshold) return null;

  const darkProfile = getColorProfile(detail.darkRgb);
  if ((strategy === "portrait" || strategy === "animal") && darkProfile.h >= 10 && darkProfile.h <= 45 && darkProfile.s > 0.2) {
    return findPaletteAnchor(
      (color) => color.profile.v <= 0.42 && color.profile.s >= 0.15 && isHueNear(color.profile.h, 28, 28),
      detail.darkRgb,
    );
  }
  if ((darkProfile.h <= 16 || darkProfile.h >= 344) && darkProfile.s > 0.35) {
    return findPaletteAnchor(
      (color) => color.profile.v <= 0.45 && color.profile.s >= 0.28 && isHueNear(color.profile.h, 0, 24),
      detail.darkRgb,
    );
  }
  if (strategy === "landscape" && darkProfile.h >= 70 && darkProfile.h <= 160 && darkProfile.s >= 0.2) {
    return findPaletteAnchor((color) => isGreenLikeColor(color) && color.profile.v <= 0.45, detail.darkRgb);
  }
  if (detail.veryDarkRatio >= 0.06 && darkProfile.s <= 0.38) {
    return findPaletteAnchor((color) => color.profile.v <= 0.12 && color.profile.s <= 0.22, detail.darkRgb);
  }
  return null;
}

function getPinnedSemanticColor(profile, strategy) {
  if (profile.v >= 0.9 && profile.s <= 0.14) {
    return findPaletteAnchor((color) => color.profile.v >= 0.9 && color.profile.s <= 0.12, profileToRgb(profile));
  }
  if (profile.v <= 0.14 && profile.s <= 0.35) {
    return findPaletteAnchor((color) => color.profile.v <= 0.14 && color.profile.s <= 0.24, profileToRgb(profile));
  }
  if ((strategy === "portrait" || strategy === "animal") && profile.h >= 12 && profile.h <= 42 && profile.v <= 0.52 && profile.s >= 0.22) {
    return findPaletteAnchor(
      (color) => color.profile.v <= 0.45 && color.profile.s >= 0.14 && isHueNear(color.profile.h, 28, 28),
      profileToRgb(profile),
    );
  }
  if (strategy === "landscape" && profile.h >= 180 && profile.h <= 230 && profile.v >= 0.74 && profile.s >= 0.14) {
    return findPaletteAnchor((color) => isBlueLikeColor(color) && color.profile.v >= 0.55, profileToRgb(profile));
  }
  if (strategy === "landscape" && profile.h >= 78 && profile.h <= 155 && profile.s >= 0.2 && profile.v >= 0.22) {
    return findPaletteAnchor((color) => isGreenLikeColor(color), profileToRgb(profile));
  }
  if (strategy === "graphic" && profile.s >= 0.62 && profile.v >= 0.42) {
    return findPaletteAnchor((color) => isVividColor(color) && hueDistance(color.profile.h, profile.h) <= 16, profileToRgb(profile));
  }
  return null;
}

function getHueCandidates(profile, strategy) {
  const usable = palette.filter((color) => !color.transparent);
  let candidates;
  if (profile.s < 0.12) {
    candidates = usable.filter((color) => color.profile.s <= 0.2);
  } else if (strategy === "portrait") {
    candidates = getPortraitCandidates(profile, usable);
  } else if (strategy === "animal") {
    candidates = getAnimalCandidates(profile, usable);
  } else if (strategy === "landscape") {
    candidates = getLandscapeCandidates(profile, usable);
  } else if (strategy === "graphic") {
    candidates = getGraphicCandidates(profile, usable);
  } else if (profile.h >= 14 && profile.h < 48 && profile.v >= 0.48 && profile.s >= 0.18 && profile.s < 0.62) {
    candidates = usable.filter((color) => isSkinLikeColor(color));
  } else if (profile.h >= 10 && profile.h < 45 && profile.v < 0.58 && profile.s >= 0.18 && profile.s < 0.72) {
    candidates = usable.filter((color) => isBrownLikeColor(color));
  } else if (profile.h >= 42 && profile.h < 72) {
    candidates = usable.filter((color) => isHueNear(color.profile.h, 56, 24));
  } else if (profile.h >= 18 && profile.h < 42) {
    candidates = usable.filter((color) => isHueNear(color.profile.h, 30, 24));
  } else if (profile.h < 18 || profile.h >= 345) {
    candidates = usable.filter((color) => isHueNear(color.profile.h, 0, 22));
  } else if (profile.h >= 72 && profile.h < 165) {
    candidates = usable.filter((color) => isHueNear(color.profile.h, 118, 56));
  } else if (profile.h >= 165 && profile.h < 255) {
    candidates = usable.filter((color) => isHueNear(color.profile.h, 208, 52));
  } else if (profile.h >= 255 && profile.h < 330) {
    candidates = usable.filter((color) => isHueNear(color.profile.h, 286, 44));
  } else {
    candidates = usable;
  }
  return candidates.length ? candidates : usable;
}

function findNearestWithBias(rgb, candidates, profile, strategy) {
  const lab = rgbToLab(rgb);
  let best = candidates[0] || palette.find((color) => !color.transparent) || palette[0];
  let bestDistance = Number.POSITIVE_INFINITY;

  for (const color of candidates) {
    let distance = colorDistance(lab, color.lab);
    const hueGap = hueDistance(profile.h, color.profile.h);
    const valueGap = Math.abs(profile.v - color.profile.v);
    distance *= 1 + hueGap / 220;
    distance *= 1 + valueGap * 0.25;

    if (profile.v > 0.72 && color.profile.v > 0.86 && color.profile.s <= 0.12) distance *= 0.82;
    if (profile.v < 0.24 && color.profile.v < 0.18 && color.profile.s <= 0.22) distance *= 0.8;
    if (strategy === "portrait") {
      if (isSkinHue(profile) && isSkinLikeColor(color)) distance *= 0.76;
      if (isRedHue(profile) && isHueNear(color.profile.h, 0, 20)) distance *= 0.86;
      if (profile.h >= 18 && profile.h <= 42 && profile.v <= 0.52 && isBrownLikeColor(color)) distance *= 0.88;
    }
    if (strategy === "animal") {
      if (isBrownLikeColor(color) && profile.h >= 12 && profile.h <= 52) distance *= 0.82;
      if (isNeutralLikeColor(color) && profile.s < 0.22) distance *= 0.82;
      if (isGreenLikeColor(color) && profile.h >= 72 && profile.h <= 160) distance *= 0.88;
      if (isBlueLikeColor(color) && profile.h >= 170 && profile.h <= 240) distance *= 0.9;
      if (isSkinLikeColor(color) && profile.s < 0.24) distance *= 1.14;
    }
    if (strategy === "landscape") {
      if (isBlueLikeColor(color) && profile.h >= 170 && profile.h <= 240) distance *= 0.78;
      if (isGreenLikeColor(color) && profile.h >= 70 && profile.h <= 165) distance *= 0.8;
      if (isWarmEarthColor(color) && profile.h >= 18 && profile.h <= 62 && profile.v <= 0.72) distance *= 0.84;
      if (isSkinLikeColor(color) && profile.h >= 60 && profile.h <= 210) distance *= 1.18;
    }
    if (strategy === "graphic") {
      if (isVividColor(color) && profile.s >= 0.45) distance *= 0.78;
      if (isNeutralLikeColor(color) && profile.s < 0.14) distance *= 0.78;
      if (profile.v < 0.22 && color.profile.v > 0.35) distance *= 1.18;
      if (profile.s > 0.6 && color.profile.s < 0.28) distance *= 1.16;
    }
    if (profile.s > 0.36 && hueGap <= 18) distance *= 0.92;

    if (distance < bestDistance) {
      bestDistance = distance;
      best = color;
    }
  }
  return best;
}

function getColor(code) {
  return palette.find((color) => color.code === code) || palette[0];
}

function findColorByCode(code) {
  return palette.find((color) => color.code === code) || null;
}

function colorsByCode(codes) {
  const allowed = new Set(codes);
  return palette.filter((color) => allowed.has(color.code));
}

function findPaletteAnchor(predicate, rgbHint) {
  const candidates = palette.filter((color) => !color.transparent && predicate(color));
  if (!candidates.length) return null;
  return findNearest(rgbHint, candidates);
}

function profileToRgb(profile) {
  return hsvToRgb(profile.h, profile.s, profile.v);
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const hh = (h % 360) / 60;
  const x = c * (1 - Math.abs((hh % 2) - 1));
  let rgb = [0, 0, 0];
  if (hh >= 0 && hh < 1) rgb = [c, x, 0];
  else if (hh < 2) rgb = [x, c, 0];
  else if (hh < 3) rgb = [0, c, x];
  else if (hh < 4) rgb = [0, x, c];
  else if (hh < 5) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  const m = v - c;
  return rgb.map((value) => Math.round((value + m) * 255));
}

function hueDistance(a, b) {
  const diff = Math.abs(a - b) % 360;
  return Math.min(diff, 360 - diff);
}

function isHueNear(hue, target, tolerance) {
  return hueDistance(hue, target) <= tolerance;
}

function getPortraitCandidates(profile, usable) {
  const { h, s, v } = profile;
  if (h >= 14 && h < 48 && v >= 0.48 && s >= 0.18 && s < 0.58) return usable.filter((color) => isSkinLikeColor(color));
  if (h >= 10 && h < 45 && v < 0.58 && s >= 0.18 && s < 0.72) return usable.filter((color) => isBrownLikeColor(color));
  if (h >= 255 && h < 330) return usable.filter((color) => isPurpleLikeColor(color) || isPinkLikeColor(color));
  return getGenericHueCandidates(profile, usable);
}

function getAnimalCandidates(profile, usable) {
  const { h, s, v } = profile;
  if (s < 0.2) return usable.filter((color) => isNeutralLikeColor(color) || isBrownLikeColor(color));
  if (h >= 10 && h <= 58) return usable.filter((color) => isBrownLikeColor(color) || isWarmEarthColor(color) || isSkinLikeColor(color));
  if (h >= 58 && h <= 170) return usable.filter((color) => isGreenLikeColor(color) || isWarmEarthColor(color));
  if (h >= 170 && h <= 255) return usable.filter((color) => isBlueLikeColor(color) || isNeutralLikeColor(color));
  return getGenericHueCandidates(profile, usable);
}

function getLandscapeCandidates(profile, usable) {
  const { h, s, v } = profile;
  if (s < 0.14 && v > 0.6) return usable.filter((color) => isNeutralLikeColor(color) || isBlueLikeColor(color));
  if (h >= 170 && h <= 255) return usable.filter((color) => isBlueLikeColor(color) || isNeutralLikeColor(color));
  if (h >= 72 && h <= 165) return usable.filter((color) => isGreenLikeColor(color) || isWarmEarthColor(color));
  if (h >= 18 && h <= 72) return usable.filter((color) => isWarmEarthColor(color) || isBrownLikeColor(color));
  return getGenericHueCandidates(profile, usable);
}

function getGraphicCandidates(profile, usable) {
  const { s } = profile;
  if (s < 0.14) return usable.filter((color) => isNeutralLikeColor(color));
  if (s >= 0.5) return usable.filter((color) => isVividColor(color) && hueDistance(color.profile.h, profile.h) <= 28);
  return getGenericHueCandidates(profile, usable);
}

function getGenericHueCandidates(profile, usable) {
  const { h, s, v } = profile;
  if (s < 0.12) return usable.filter((color) => color.profile.s <= 0.2);
  if (h >= 14 && h < 48 && v >= 0.48 && s >= 0.18 && s < 0.58) return usable.filter((color) => isSkinLikeColor(color));
  if (h >= 10 && h < 45 && v < 0.58 && s >= 0.18 && s < 0.72) return usable.filter((color) => isBrownLikeColor(color));
  if (h >= 42 && h < 72) return usable.filter((color) => isHueNear(color.profile.h, 56, 24));
  if (h >= 18 && h < 42) return usable.filter((color) => isHueNear(color.profile.h, 30, 24));
  if (h < 18 || h >= 345) return usable.filter((color) => isHueNear(color.profile.h, 0, 22));
  if (h >= 72 && h < 165) return usable.filter((color) => isHueNear(color.profile.h, 118, 56));
  if (h >= 165 && h < 255) return usable.filter((color) => isHueNear(color.profile.h, 208, 52));
  if (h >= 255 && h < 330) return usable.filter((color) => isHueNear(color.profile.h, 286, 44));
  if (v < 0.52) return usable.filter((color) => isBrownLikeColor(color));
  return usable;
}

function isSkinLikeColor(color) {
  const { h, s, v } = color.profile;
  return h >= 8 && h <= 48 && s >= 0.08 && s <= 0.62 && v >= 0.45;
}

function isBrownLikeColor(color) {
  const { h, s, v } = color.profile;
  return h >= 8 && h <= 50 && s >= 0.14 && v <= 0.68;
}

function isNeutralLikeColor(color) {
  return color.profile.s <= 0.2;
}

function isGreenLikeColor(color) {
  return color.profile.h >= 72 && color.profile.h <= 165 && color.profile.s >= 0.12;
}

function isBlueLikeColor(color) {
  return color.profile.h >= 170 && color.profile.h <= 255 && color.profile.s >= 0.12;
}

function isPurpleLikeColor(color) {
  return color.profile.h >= 255 && color.profile.h <= 330 && color.profile.s >= 0.14;
}

function isPinkLikeColor(color) {
  return (color.profile.h >= 330 || color.profile.h <= 12) && color.profile.v >= 0.52 && color.profile.s >= 0.14;
}

function isWarmEarthColor(color) {
  const { h, s, v } = color.profile;
  return h >= 28 && h <= 72 && s >= 0.14 && v >= 0.2 && v <= 0.82;
}

function isVividColor(color) {
  return color.profile.s >= 0.42 && color.profile.v >= 0.3;
}

function isRedHue(profile) {
  return profile.s > 0.35 && (profile.h <= 24 || profile.h >= 345);
}

function isSkinHue(profile) {
  return profile.h >= 14 && profile.h < 48 && profile.s >= 0.18 && profile.s < 0.62;
}


