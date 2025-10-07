import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
// FlatList é otimizado para listas longas (renderiza apenas itens visíveis)
import Header from '../components/Header';

const ProductsScreen = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('http://SEU_BACKEND/api/products') // Substituir pela URL real da API
      .then(response => response.json())
      .then(data => setProducts(data))
      .catch(error => console.error('Erro ao carregar produtos:', error));
  }, []);
  return (
    <View style={styles.container}>
      <Header logo={require('../assets/images/logonike.png')} />

      <FlatList
        data={products} // Fonte de dados
        keyExtractor={(item) => item.id} // Extrai chaves únicas
        renderItem={(
          { item } // Como renderizar cada item
        ) => (
          <View style={styles.productCard}>
            <Image source={item.imagem} style={styles.productImagem} />
            <View style={styles.productInfo}>
              <Text style={styles.productNome}>{item.nome}</Text>
              <Text style={styles.productDescricao}>{item.descricao}</Text>
              <Text style={styles.productPreco}>{item.preco}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent} // Estilo da lista
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContent: {
    padding: 20,
  },
  productCard: {
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#f9f9f9',
    elevation: 3,
  },
  productImagem: {
    width: '100%',
    height: 350,
  },
  productInfo: {
    padding: 15,
  },
  productNome: {
    fontSize: 12, // Tamanho grande
    fontWeight: 'bold', // Deixa o texto em negrito
    color: '#111', // Cor do texto (quase preto)
    textTransform: 'uppercase', // Transforma todas as letras em maiúsculas
    letterSpacing: 2, // Espaçamento entre as letras
    textShadowColor: 'rgba(0, 0, 0, 0.2)', // Sombra no texto para dar destaque
    textShadowOffset: { width: 1, height: 1 }, // Posição da sombra (horizontal e vertical)
    textShadowRadius: 5, // Suavidade da sombra
    marginBottom: 5,
  },
  productDescricao: {
    color: '#111', // Cor do texto (quase preto)
    textShadowColor: 'rgba(0, 0, 0.2)', // Sombra no texto para dar destaque
    textShadowOffset: { width: 1, height: 1 }, // Posição da sombra (horizontal e vertical)
    textShadowRadius: 5, // Suavidade da sombra
  },
  productPreco: {
    fontSize: 12, // Tamanho grande
    fontWeight: 'bold', // Deixa o texto em negrito
    color: '#111', // Cor do texto (quase preto)
    textTransform: 'uppercase', // Transforma todas as letras em maiúsculas
    letterSpacing: 2, // Espaçamento entre as letras
    textShadowColor: 'rgba(0, 0, 0, 0.2)', // Sombra no texto para dar destaque
    textShadowOffset: { width: 1, height: 1 }, // Posição da sombra (horizontal e vertical)
    textShadowRadius: 5, // Suavidade da sombra
    marginTop: 10,
  },
});

export default ProductsScreen;
