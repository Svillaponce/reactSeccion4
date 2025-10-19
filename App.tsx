import { SafeAreaView } from 'react-native-safe-area-context';
import { HelloWorldScreen } from './src/presentation/screens/HelloWorldScreen';
import { CounterScreen } from './src/presentation/screens/CounterScreen';
import { PaperProvider } from 'react-native-paper';
import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
import Icons from '@react-native-vector-icons/material-design-icons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

export const App = () => {
  return (
    
    <PaperProvider
      settings={{
        icon: (props) => <Ionicons {...props}/>
      }}
    >
      <SafeAreaView style={{flex: 1}}>
      {/** Componentes **/}
      {/**<HelloWorldScreen name = 'Sebastian Villa Ponce'/>**/}
      {/**<CounterScreen/>**/}
      <CounterM3Screen/>
    </SafeAreaView>
    </PaperProvider>
    
  )
}