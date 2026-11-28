import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Image, SafeAreaView } from 'react-native';

const CATEGORIES = ['Все', 'Бургеры', 'Пицца', 'Роллы', 'Напитки'];
const MENU = [
  { id: 1, title: 'Двойной Чизбургер', category: 'Бургеры', weight: '320 г', desc: 'Две котлеты из говядины, сыр чеддер и фирменный соус.', price: 390, img: 'https://unsplash.com' },
  { id: 2, title: 'Пицца Пепперони', category: 'Пицца', weight: '550 г', desc: 'Хрустящее тесто, томатный соус, моцарелла и пепперони.', price: 640, img: 'https://unsplash.com' },
  { id: 3, title: 'Филадельфия Классик', category: 'Роллы', weight: '260 г', desc: 'Охлаждённый лосось, сливочный сыр, авокадо и рис.', price: 520, img: 'https://unsplash.com' },
  { id: 4, title: 'Домашний Лимонад', category: 'Напитки', weight: '500 мл', desc: 'Освежающий напиток с мятой и лаймом.', price: 190, img: 'https://unsplash.com' },
];

export default function HomeScreen() {
  const [cat, setCat] = useState('Все');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});

  const add = (id: number) => setCart(p => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const sub = (id: number) => setCart(p => { const u = { ...p }; if (u[id] > 1) u[id]--; else delete u[id]; return u; });

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalSum = MENU.reduce((s, i) => s + (cart[i.id] || 0) * i.price, 0);
  const items = MENU.filter(i => (cat === 'Все' || i.category === cat) && i.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <View>
          <Text style={s.logo}>Dert-FOOD</Text>
          <Text style={s.addr}>Доставка: ул. Ленина, 15 • 30 мин</Text>
        </View>
        <Pressable style={s.cartBtn} onPress={() => alert(`В корзине: ${totalCount} шт. на ${totalSum} ₽`)}>
          <Text style={s.cartTxt}>Корзина ({totalCount}) • {totalSum} ₽</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={s.body}>
        <View style={s.banner}>
          <Text style={s.bTitle}>Скидка 20% на первый заказ</Text>
          <Text style={s.bSub}>Промокод QUICK20</Text>
        </View>

        <TextInput style={s.input} placeholder="Поиск блюд..." value={search} onChangeText={setSearch} />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
          {CATEGORIES.map(c => (
            <Pressable key={c} style={[s.chip, cat === c && s.chipAct]} onPress={() => setCat(c)}>
              <Text style={[s.chipTxt, cat === c && s.chipTxtAct]}>{c}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={s.grid}>
          {items.map(i => {
            const n = cart[i.id] || 0;
            return (
              <View key={i.id} style={s.card}>
                <Image source={{ uri: i.img }} style={s.img} />
                <View style={{ padding: 12 }}>
                  <Text style={s.title}>{i.title} ({i.weight})</Text>
                  <Text style={s.desc}>{i.desc}</Text>
                  <View style={s.row}>
                    <Text style={s.price}>{i.price} ₽</Text>
                    {n === 0 ? (
                      <Pressable style={s.addBtn} onPress={() => add(i.id)}><Text style={s.addTxt}>В корзину</Text></Pressable>
                    ) : (
                      <View style={s.cntRow}>
                        <Pressable onPress={() => sub(i.id)} style={s.cBtn}><Text style={s.cTxt}>−</Text></Pressable>
                        <Text style={s.cVal}>{n}</Text>
                        <Pressable onPress={() => add(i.id)} style={s.cBtn}><Text style={s.cTxt}>+</Text></Pressable>
                      </View>
                    )}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f7' },
  header: { backgroundColor: '#fff', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: '#eee' },
  logo: { fontSize: 22, fontWeight: '800', color: '#ff5c00' },
  addr: { fontSize: 12, color: '#666' },
  cartBtn: { backgroundColor: '#ff5c00', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  cartTxt: { color: '#fff', fontWeight: '700' },
  body: { padding: 16, maxWidth: 1000, alignSelf: 'center', width: '100%' },
  banner: { backgroundColor: '#222', borderRadius: 14, padding: 16, marginBottom: 14 },
  bTitle: { color: '#fff', fontSize: 18, fontWeight: '700' },
  bSub: { color: '#fbbf24', marginTop: 4 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 10, borderWidth: 1, borderColor: '#ddd', marginBottom: 12 },
  chip: { backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, marginRight: 8, borderWidth: 1, borderColor: '#ddd' },
  chipAct: { backgroundColor: '#ff5c00', borderColor: '#ff5c00' },
  chipTxt: { color: '#333', fontWeight: '600' },
  chipTxtAct: { color: '#fff' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  card: { backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', width: '100%', maxWidth: 300, borderWidth: 1, borderColor: '#eee' },
  img: { width: '100%', height: 150 },
  title: { fontSize: 16, fontWeight: '700' },
  desc: { fontSize: 13, color: '#666', marginVertical: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  price: { fontSize: 16, fontWeight: '800' },
  addBtn: { backgroundColor: '#fff1e8', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  addTxt: { color: '#ff5c00', fontWeight: '700' },
  cntRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 8 },
  cBtn: { paddingHorizontal: 10, paddingVertical: 4 },
  cTxt: { fontSize: 16, fontWeight: '700' },
  cVal: { fontWeight: '700', marginHorizontal: 6 },
});
