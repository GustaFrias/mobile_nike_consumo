import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from 'react-native';
// Linking: para abrir URLs externas
// TouchableOpacity: botão que diminui opacidade quando pressionado
import { Ionicons } from '@expo/vector-icons'; // Ícones
import Header from '../components/Header';

const ContactScreen = () => {
  const handlePress = (handlePressLinks) => {

    if (handlePressLinks === 'logo-facebook') {
      Linking.openURL('https://www.facebook.com/');
    } else if (handlePressLinks == 'logo-instagram') {
      Linking.openURL('https://www.instagram.com/');
    } else if (handlePressLinks == 'logo-twitter') {
      Linking.openURL('https://x.com/');
    } else if (handlePressLinks == 'mail') {
      Linking.openURL('mailto:contato@marca.com.br');
    }
    return <handlePressLinks />; // Abre cliente de email
  };

  return (
    
    <View style={styles.container}>
      <Header style={styles.head} logo={require('../assets/images/logonike.png')} />
      <View style={styles.content}>
        <Text style={styles.title}>Entre em Contato</Text>

        <TouchableOpacity style={styles.contactItem} onPress= {()=> handlePress('mail')}>
          {/* Botão clicável */}
          <Ionicons name="mail" size={24} color="#111" />
          <Text style={styles.contactText}>contatonike@nike.com.br</Text>
        </TouchableOpacity>

        {/* ... outros botões de contato */}

        <View style={styles.socialMedia}>
          {/* Container para ícones sociais */}
          <TouchableOpacity style={styles.socialIcon}>
            <Ionicons name="logo-facebook" size={32} color="#111" onPress = {()=> handlePress('logo-facebook')}/>
            <Ionicons name="logo-instagram" size={32} color="#111" onPress = {()=> handlePress('logo-instagram')}/>
            <Ionicons name="logo-twitter" size={32} color="#111" onPress = {()=> handlePress('logo-twitter')}/>
          </TouchableOpacity>
          {/* ... outros ícones */}
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa todo espaço possivel da tela.
    backgroundColor: '#fff',
    position: 'relative', // Configura a View principal como um contêiner relativo, o que permite usar o posicionamento absoluto dentro dela.
  },
  head: {
    position: 'absolute', // Define que esse elemento será posicionado de forma absoluta em relação a View pai.
    top: 0,// Posiciona o elemento no topo da tela (distância de 0 pixels do topo)
    zIndex: 1,// Coloca o elemento "acima" de outros elementos na tela. Usado para garantir que o elemento fique visível sobre outros.
  },
  content: {
    padding: 20,
    flex: 1, // ocupa todo espaço possivel da tela.
    justifyContent: 'center',
  },
  title: {
    fontSize: 20, // Tamanho grande
    fontWeight: 'bold', // Deixa o texto em negrito
    color: '#111', // Cor do texto (quase preto)
    textTransform: 'uppercase', // Transforma todas as letras em maiúsculas
    letterSpacing: 2, // Espaçamento entre as letras
    textAlign: 'center', // Centraliza o texto dentro da caixa dele
    textShadowColor: 'rgba(0, 0, 0, 0.2)', // Sombra no texto para dar destaque
    textShadowOffset: { width: 1, height: 1 }, // Posição da sombra (horizontal e vertical)
    textShadowRadius: 5, // Suavidade da sombra
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginTop: 10,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 15,
    color: '#333',
  },
  socialMedia: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  socialIcon: {
    marginHorizontal: 15,
    flexDirection: 'row',
  },
});

export default ContactScreen;
