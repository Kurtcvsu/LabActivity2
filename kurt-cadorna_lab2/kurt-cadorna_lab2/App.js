import { StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';

export default function App() {
  return (
    <View style={styles.body}>
      <Card style={styles.container}>
        <Card.Content>
            <Text style={styles.top}> STUDENT PROFILE </Text>

            <Text style={styles.label}>Name:  </Text>
            <Text style={styles.info}>Kurt P. Cadorna</Text>

            <Text style={styles.label}>Age: </Text>
            <Text style={styles.info}>20 </Text>

            <Text style={styles.label}>Student Number: </Text>
            <Text style={styles.info}>202303697</Text>


            <Text style={styles.label}>Course: </Text>
            <Text style={styles.info}>BS in Computer Science</Text>

            <Text style={styles.label}>Year & Section: </Text>
            <Text style={styles.info}>3-3</Text>

            <Text style={styles.label}>About Me:</Text>
            <Text style={styles.info}>A computer Science Student who lives in Dasmarinas, Cavite. He wants to live a normal life.</Text>

            <Text style={styles.label}>Achievements: </Text>
            <Text style={styles.info}>
              <li style={styles.li} >AWS Learning Club - Spade: Support Council</li>
              <li style={styles.li}>CSSO - Support Council</li>
            </Text>

            <Text style={styles.label}>Skills: </Text>
            <Text style={styles.info}>
             <li style={styles.li} >Python</li>
             <li style={styles.li}>HTML/CSS</li>
             <li style={styles.li}>Java</li>
            </Text>



        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
      backgroundColor: '#E45A92',
      flex: 1,
      justifyContent: 'center',
  },
  container: {
    display:'flex',
    paddingLeft:20,
    paddingTop: 10,
    paddingRight:15,
    paddingBottom:10,
    margin: 15,
    borderRadius: 20,
    backgroundColor: '#3E1E68',
    borderColor: '#F9F8F6',
    borderWidth: 2,
    opacity: '80%',
    shadowColor: '#ffffff',
    shadowOpacity: 0.6,
    textDecorationColor: '#ffffff',
    
  },
  top: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 30,
    textAlign: 'center',
    color: '#E45A92',
    fontFamily: 'Arial',
  },
  label: {
    fontFamily: 'Arial',
    fontSize: 14,
    fontWeight: '700',
    color: '#FFACAC',
  },
  info: {
    fontFamily: 'Arial',
    fontSize: 15,
    fontWeight: '500',
    color: '#F9F8F6',
    marginBottom: 8,
  },
  li: {
    marginBottom: 5,

  }

});
