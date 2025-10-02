
import './App.css';
import DataTable from './components/DataTable.js'
import Header from './components/Header.js'
// http://www.mapquestapi.com/datamanager/v2/get-table-data
// https://datausa.io/api/data?drilldowns=Nation&measures=Population
function App() {
  return (
    <div className="App">
     <Header />
     <DataTable />
    </div>
  );
}

export default App;
