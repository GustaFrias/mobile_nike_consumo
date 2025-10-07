import React, { useState } from 'react';
import { View, Text, Image, FlatList, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import Header from '../components/Header';
import ImageViewer from 'react-native-image-zoom-viewer'; // Usando o ImageViewer para o zoom e navegação

const GalleryScreen = () => {
  const [images, setImages] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    fetch('http://SEU_BACKEND/api/images')  // Ajuste para a URL correta da sua API
      .then(response => response.json())
      .then(data => setImages(data))
      .catch(error => console.error('Erro ao carregar imagens:', error));
  }, []);

  const openModal = (index) => {
    setSelectedImageIndex(index);  // Define qual imagem será exibida no modal
    setIsModalVisible(true);  // Abre o modal
  };

  const closeModal = () => {
    setIsModalVisible(false);  // Fecha o modal
  };

  
  const imageUrls = images.map(image => ({
    url: Image.resolveAssetSource(image).uri, 
  }));

  return (
    <View style={styles.container}>
      <Header logo={require('../assets/images/logonike.png')} />

      <Text style={styles.title}>SNKRS</Text>

      <FlatList
        data={images}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => openModal(index)}>
            <Image source={item} style={styles.galleryImage} />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.galleryContainer}
      />

      {/* Modal para visualização das imagens */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <ImageViewer
              imageUrls={imageUrls}  // Passa o array de objetos com o formato correto
              index={selectedImageIndex}  // Define a imagem inicial
              onCancel={closeModal}  // Fecha o modal ao clicar fora
              enableSwipeDown={true}  // Permite fechar o modal com swipe para baixo
              renderImage={props => (
                <Image
                  {...props}
                  style={styles.modalImage} // Estilo para a imagem no modal
                  resizeMode="contain" // Redimensiona a imagem proporcionalmente sem distorções
                />
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginTop: 15,
    marginVertical: 20,
  },
  galleryContainer: {
    width: '100%',
    padding: 10,
  },
  galleryImage: {

    width: 180, 
    height: 180,
    margin: 4,
    borderRadius: 8,
  },
  modalOverlay: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(169, 169, 169, 0.7)', 
  },
  modalContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent', 
  },
  modalImage: {
    width: '100%',  
    height: '100%',
    borderRadius: 8, 
    alignSelf: 'center',
  },
});

export default GalleryScreen;
