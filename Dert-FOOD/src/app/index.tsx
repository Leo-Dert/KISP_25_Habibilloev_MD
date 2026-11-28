import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Modal, SafeAreaView } from 'react-native';

const CATEGORIES = ['Все', 'Бургеры', 'Пицца', 'Роллы', 'Напитки'];
const MENU = [
  { id: 1, title: 'Двойной Чизбургер', category: 'Бургеры', weight: '320 г', desc: 'Две котлеты из говядины, сыр чеддер и фирменный соус.', price: 390, emoji: '🍔' },
  { id: 2, title: 'Пицца Пепперони', category: 'Пицца', weight: '550 г', desc: 'Хрустящее тесто, томатный соус, моцарелла и пепперони.', price: 640, emoji: '🍕' },
  { id: 3, title: 'Филадельфия Классик', category: 'Роллы', weight: '260 г', desc: 'Охлаждённый лосось, сливочный сыр, авокадо и рис.', price: 520, emoji: '🍣' },
  { id: 4, title: 'Пицца Маргарита', category: 'Пицца', weight: '490 г', desc: 'Классические томаты, нежная моцарелла и базилик.', price: 490, emoji: '🍕' },
  { id: 5, title: 'Чикен Бургер BBQ', category: 'Бургеры', weight: '290 г', desc: 'Хрустящее куриное филе, бекон и соус барбекю.', price: 340, emoji: '🍔' },
  { id: 6, title: 'Домашний Лимонад', category: 'Напитки', weight: '500 мл', desc: 'Освежающий напиток с мятой и лаймом.', price: 190, emoji: '🍹' },
];

type Order = { id: number; items: string; total: number; address: string; status: string };

export default function HomeScreen() {
  const [cat, setCat] = useState('Все');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [deliveryType, setDeliveryType] = useState<'Доставка' | 'Самовывоз'>('Доставка');
  const [address, setAddress] = useState('ул. Ленина, 15, кв. 42');
  const [payment, setPayment] = useState<'Картой онлайн' | 'Наличными'>('Картой онлайн');
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersOpen, setOrdersOpen] = useState(false);

  const add = (id: number) => setCart(p => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const sub = (id: number) => setCart(p => { const u = { ...p }; if (u[id] > 1) u[id]--; else delete u[id]; return u; });

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const rawSum = MENU.reduce((s, i) => s + (cart[i.id] || 0) * i.price, 0);
  const finalSum = Math.round(rawSum * (1 - discount));
  const items = MENU.filter(i => (cat === 'Все' || i.category === cat) && i.title.toLowerCase().includes(search.toLowerCase()));

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'QUICK20') { setDiscount(0.2); alert('Скидка 20% применена!'); }
    else { setDiscount(0); alert('Попробуйте промокод QUICK20'); }
  };

  const placeOrder = () => {
    if (totalCount === 0) return;
    if (deliveryType === 'Доставка' && !address.trim()) { alert('Укажите адрес'); return; }
    const summary = MENU.filter(i => cart[i.id]).map(i => `${i.title} ×${cart[i.id]}`).join(', ');
    setOrders(prev => [{ id: Math.floor(1000 + Math.random() * 9000), items: summary, total: finalSum, address: deliveryType === 'Доставка' ? address : 'Самовывоз', status: 'Готовится' }, ...prev]);
    setCart({}); setDiscount(0); setPromo(''); setCartOpen(false); setOrdersOpen(true);
  };
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <View>
          <Text style={s.logo}>Dert-FOOD</Text>
          <Text style={s.addr}>{deliveryType}: {address} • 30 мин</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable style={s.ordersBtn} onPress={() => setOrdersOpen(true)}><Text style={s.ordersTxt}>Заказы ({orders.length})</Text></Pressable>
          <Pressable style={s.cartBtn} onPress={() => setCartOpen(true)}><Text style={s.cartTxt}>Корзина ({totalCount}) • {finalSum} ₽</Text></Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.body}>
        <View style={s.banner}>
          <Text style={s.bTitle}>Скидка 20% на первый заказ в Dert-FOOD</Text>
          <Text style={s.bSub}>Введите промокод QUICK20 в корзине</Text>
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
                <View style={s.imgBox}><Text style={{ fontSize: 54 }}>{i.emoji}</Text></View>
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

      <Modal visible={cartOpen} animationType="slide" transparent>
        <View style={s.modalBg}>
          <View style={s.modalBox}>
            <View style={s.row}><Text style={s.modalTitle}>Корзина</Text><Pressable onPress={() => setCartOpen(false)}><Text style={{ fontSize: 18, fontWeight: '700' }}>✕</Text></Pressable></View>
            <ScrollView style={{ marginVertical: 10 }}>
              {totalCount === 0 ? <Text style={{ color: '#666', marginVertical: 20 }}>Корзина пуста</Text> : (
                <>
                  {MENU.filter(i => cart[i.id]).map(i => (
                    <View key={i.id} style={s.cartItem}>
                      <Text style={{ flex: 1, fontWeight: '600' }}>{i.title} ({i.price} ₽)</Text>
                      <View style={s.cntRow}>
                        <Pressable onPress={() => sub(i.id)} style={s.cBtn}><Text style={s.cTxt}>−</Text></Pressable>
                        <Text style={s.cVal}>{cart[i.id]}</Text>
                        <Pressable onPress={() => add(i.id)} style={s.cBtn}><Text style={s.cTxt}>+</Text></Pressable>
                      </View>
                    </View>
                  ))}
                  <View style={[s.row, { marginTop: 12 }]}>
                    <TextInput style={[s.input, { flex: 1, marginBottom: 0, marginRight: 8 }]} placeholder="Промокод (QUICK20)" value={promo} onChangeText={setPromo} />
                    <Pressable style={s.addBtn} onPress={applyPromo}><Text style={s.addTxt}>Ок</Text></Pressable>
                  </View>
                  <Text style={s.label}>Получение:</Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
                    {(['Доставка', 'Самовывоз'] as const).map(t => (
                      <Pressable key={t} style={[s.chip, deliveryType === t && s.chipAct]} onPress={() => setDeliveryType(t)}><Text style={[s.chipTxt, deliveryType === t && s.chipTxtAct]}>{t}</Text></Pressable>
                    ))}
                  </View>
                  {deliveryType === 'Доставка' && <TextInput style={s.input} placeholder="Адрес доставки" value={address} onChangeText={setAddress} />}
                  <Text style={s.label}>Оплата:</Text>
                  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
                    {(['Картой онлайн', 'Наличными'] as const).map(p => (
                      <Pressable key={p} style={[s.chip, payment === p && s.chipAct]} onPress={() => setPayment(p)}><Text style={[s.chipTxt, payment === p && s.chipTxtAct]}>{p}</Text></Pressable>
                    ))}
                  </View>
                  <Text style={s.totalText}>Итого: {finalSum} ₽</Text>
                  <Pressable style={s.checkoutBtn} onPress={placeOrder}><Text style={s.checkoutTxt}>Подтвердить заказ</Text></Pressable>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal visible={ordersOpen} animationType="slide" transparent>
        <View style={s.modalBg}>
          <View style={s.modalBox}>
            <View style={s.row}><Text style={s.modalTitle}>Мои заказы</Text><Pressable onPress={() => setOrdersOpen(false)}><Text style={{ fontSize: 18, fontWeight: '700' }}>✕</Text></Pressable></View>
            <ScrollView style={{ marginTop: 10 }}>
              {orders.length === 0 ? <Text style={{ color: '#666', marginVertical: 20 }}>Заказов пока нет</Text> : orders.map(o => (
                <View key={o.id} style={s.orderCard}>
                  <View style={s.row}><Text style={{ fontWeight: '800' }}>Заказ #{o.id}</Text><Text style={{ color: '#ff5c00', fontWeight: '700' }}>{o.status}</Text></View>
                  <Text style={{ color: '#444', marginVertical: 6 }}>{o.items}</Text>
                  <Text style={{ color: '#666', fontSize: 12 }}>Адрес: {o.address} • Итого: {o.total} ₽</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f5f7' },
  header: { backgroundColor: '#fff', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: '#eee' },
  logo: { fontSize: 22, fontWeight: '800', color: '#ff5c00' },
  addr: { fontSize: 12, color: '#666' },
  ordersBtn: { backgroundColor: '#f3f4f6', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  ordersTxt: { color: '#111', fontWeight: '700' },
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
  imgBox: { width: '100%', height: 140, backgroundColor: '#fff1e8', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700' },
  desc: { fontSize: 13, color: '#666', marginVertical: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: '800' },
  addBtn: { backgroundColor: '#fff1e8', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  addTxt: { color: '#ff5c00', fontWeight: '700' },
  cntRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 8 },
  cBtn: { paddingHorizontal: 10, paddingVertical: 4 },
  cTxt: { fontSize: 16, fontWeight: '700' },
  cVal: { fontWeight: '700', marginHorizontal: 6 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 16 },
  modalBox: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '100%', maxWidth: 480, maxHeight: '85%' },
  modalTitle: { fontSize: 20, fontWeight: '800' },
  cartItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  label: { fontWeight: '700', marginTop: 10, marginBottom: 6 },
  totalText: { fontSize: 18, fontWeight: '800', marginVertical: 12 },
  checkoutBtn: { backgroundColor: '#ff5c00', padding: 14, borderRadius: 12, alignItems: 'center' },
  checkoutTxt: { color: '#fff', fontWeight: '800', fontSize: 16 },
  orderCard: { backgroundColor: '#f9fafb', padding: 14, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
});
