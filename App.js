import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  ActivityIndicator,
  TouchableOpacity,
  FlatList
} from 'react-native';

export default function App() {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [books, setBooks] = useState([]);
  const [showtext, setShowtext] = useState(false);
  const [expandedId, setExpandedId] = useState(null);
  const [expandedId1, setExpandedId1] = useState(null);
  const KJVBibleID = 'de4e12af7f28f599-02';
  const [bookid, setBookid] = useState(null);
  const [chapter, setChapter] = useState([]);
  const [bibleverse, setBibleverse] = useState(null);

  useEffect(() => {
    fetch('https://beta.ourmanna.com/api/v1/get/?format=json', {
      headers: {
        'Accept': 'application/json',
      },
    })
      .then(res => res.json())
      .then(data => {
        setVerse(data.verse.details);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);
  

  useEffect(() => {
    fetch(`https://api.scripture.api.bible/v1/bibles/${KJVBibleID}/books`, {
        headers: {
          'api-key' : 'ed0a1735eba63fa1f2e9ae70eaf208ec'
        }
      })
      .then(res => res.json())
      .then(data => {
        setBooks(data.data);
      })
      .catch(console.error);
  }, []);
  useEffect(() => {
    if (!bookid) return; 
    fetch(`https://api.scripture.api.bible/v1/bibles/${KJVBibleID}/books/${bookid}/chapters`, {
        headers: {
          'api-key' : 'ed0a1735eba63fa1f2e9ae70eaf208ec'
        }
      })
      .then(res => res.json())
      .then(data => {
        // Filter out "intro" chapters
        const filteredChapters = data.data.filter(ch => !ch.id.toLowerCase().includes('intro'));
        setChapter(filteredChapters);
      })
      .catch(console.error);
  }, [bookid]);

  if (loading) return <ActivityIndicator style={{ marginTop: 100 }} />;

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('./assets/img.webp')}
        style={styles.imgback}
      >
        <View style={styles.content}>
          <Text style={styles.verse}>{verse.text}</Text>
          <Text style={styles.ref}>— {verse.reference}</Text>
        </View>
      </ImageBackground>      
        <FlatList
          style={{ marginTop: 10 }}
          data={books}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View>
              <TouchableOpacity
                onPress={() =>{
                  setExpandedId(expandedId === item.id ? null : item.id)
                  setBookid(item.id);
                }
                }
                style={styles.btnbooks}
              >
                <Text style={styles.bookName}>{item.name}</Text>
              </TouchableOpacity>

              {expandedId === item.id && (
                <FlatList
                  data={chapter}
                  keyExtractor={(item) => item.id}
                  horizontal={true}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={{ height: 40, width:40, backgroundColor: '#575757', marginLeft: 10, borderRadius: 10, justifyContent: 'center', alignItems: 'center' }}
                      onPress={() => setExpandedId1(expandedId1 === item.id ? null : item.id)}>
                      <Text style={{color: 'white'}} >{item.number}</Text>
                    </TouchableOpacity>
                  ) }/>
                  
                  
              )}
            </View>
          )}
        />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    marginTop: 30, 
    backgroundColor: '#D8C9AE' },
  imgback: {
    width: '100%',
    height: 200,
    borderBottomStartRadius: 30,
    borderBottomEndRadius: 30,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  welcome: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 10,
  },
  verse: {
    fontSize: 16,
    color: '#D4A017',
    textAlign: 'center',
    marginHorizontal: 20,
  },
  ref: {
    marginTop: 8,
    fontSize: 14,
    color: 'black',
    marginLeft: 160,
  },
  btnbooks: {
    backgroundColor: '#575757',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10,
  },
});
