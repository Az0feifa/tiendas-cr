// Fotos de Pexels (licencia libre, uso comercial permitido). [principal, alterna]
const ids: Record<string, [number, number]> = {
  'r-hero': [8470688, 20095286], 'r-taller': [8986033, 10162530], 'r-motor': [65623, 5158168], 'r-carro': [13380581, 13678356], 'r-herramientas': [37634609, 162553],
  'r-pastillas': [39839865, 34277926], 'r-disco': [4022543, 4022545], 'r-bateria': [37177070, 4374843], 'r-aceite': [13065693, 13065700], 'r-filtro': [41253514, 11074558],
  'r-bujias': [36086528, 8651903], 'r-amortiguador': [34357291, 34277924], 'r-llanta': [34357281, 14667455], 'r-faros': [16352272, 5549657], 'r-embrague': [28721763, 7568427],
  'r-banda': [5121549, 191738], 'r-escobillas': [15389084, 3796234], 'r-gata': [4116206, 8815801], 'r-refrigerante': [41253510, 34351909], 'r-luces-led': [33688151, 3946162],
  't-hero': [3981749, 9984695], 't-setup': [5366225, 30116608], 't-gamer': [17840843, 29150310], 't-reparacion': [6755075, 6755050], 't-accesorios': [4267775, 16387546],
  't-celular-a': [16168366, 33039024], 't-celular-b': [12741171, 17577863], 't-celular-c': [12540674, 14988552], 't-laptop-a': [6325902, 5793947], 't-laptop-b': [3747070, 7739824],
  't-audifonos': [7772548, 5269699], 't-earbuds': [33797659, 8858287], 't-reloj': [18662969, 30707908], 't-tablet': [13570165, 6373027], 't-parlante': [29617989, 12021852],
  't-powerbank': [10104285, 11031423], 't-teclado': [6804466, 28842075], 't-mouse': [13870516, 6932748], 't-monitor': [7899231, 5618615], 't-control': [30302447, 34592708],
  't-camara': [2378079, 13695990], 't-router': [29711663, 32698507],
  'c-hero': [37080685, 32549955], 'c-estampado': [33650428, 33650433], 'c-rack': [17293347, 14534753], 'c-dama': [33847264, 29090938], 'c-caballero': [39915458, 29727777],
  'c-camiseta-blanca': [12039633, 11671964], 'c-camiseta-color': [34156905, 18199559], 'c-camiseta-personalizada': [37025819, 36942017], 'c-taza': [6312237, 29783602],
  'c-taza-personalizada': [12608388, 9261411], 'c-gorra': [26956138, 16117426], 'c-hoodie': [37468338, 9594679], 'c-jeans': [4109759, 10133274], 'c-vestido': [19895956, 31683080],
  'c-blusa': [9594684, 29090944], 'c-camisa': [9558723, 41828088], 'c-tenis': [11513443, 11946030], 'c-tote': [4068314, 9787523], 'c-uniforme': [16678677, 37901553],
  'c-ninos': [38227511, 5693888], 'c-termo': [7815021, 7734745],
};
/** f('r-disco') = foto principal; f('r-disco', 1) = alterna */
export const f = (k: string, i: 0 | 1 = 0) => { const x = ids[k]; if (!x) throw new Error(`Foto sin id: ${k}`); return `px:${x[i]}`; };
