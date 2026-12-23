import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { routes } from './list';
import Layout from '../layout/Layout';

const RoutesList = () => {
  return ( 
   <Router>
    <Routes>
      <Route path="/" element={<Layout />}>
        {
          routes.map((route) => ( 
            <Route 
              key={route.index ? 'index' : route.path} 
              {...route} 
            />
          ))
        }
      </Route>
    </Routes>
   </Router>
  );
}
 
export default RoutesList;