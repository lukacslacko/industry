export const liveries = {
  red: 'Red', green: 'Forest green', blue: 'Blue', teal: 'Teal', orange: 'Orange', maroon: 'Maroon',
}
export type Livery = keyof typeof liveries
export const dieselPaint: Record<Livery, string> = {
  red: '#d73522', green: '#327744', blue: '#2469a9', teal: '#137a7a', orange: '#de681e', maroon: '#982944',
}
