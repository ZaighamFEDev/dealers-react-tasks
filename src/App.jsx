import { Routes, Route, Navigate } from 'react-router-dom'
import { ListingFiltersProvider } from './context/ListingFiltersContext.jsx'
import Layout from './components/Layout.jsx'
import ListingPage from './pages/ListingPage.jsx'
import RegistrationFormPage from './pages/RegistrationFormPage.jsx'

export default function App() {
  return (
    <ListingFiltersProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<ListingPage />} />
          <Route path="/form" element={<RegistrationFormPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </ListingFiltersProvider>
  )
}
