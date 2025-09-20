import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EmployeeListing } from './Employee_List/EmployeeListing'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <EmployeeListing/>
  </StrictMode>,
)
