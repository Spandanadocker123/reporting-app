import React from 'react'
import './sidebar.scss';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Person3OutlinedIcon from '@mui/icons-material/Person3Outlined';
import LocalGroceryStoreOutlinedIcon from '@mui/icons-material/LocalGroceryStoreOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
const SideBar = () => {
  return (
    <div className="sidebar">
      <div className="top">
        <span className="logo">Reporting Tool</span>
      </div>
      <hr/>
      <div className="bottom">
            <ul>
                <p className="title">MAIN</p>
                <li>
                    <DashboardIcon className='icon'/>
                    <span>Dashboard</span>
                </li>
                <p className="title">LISTS</p>
                <li>
                    <Person3OutlinedIcon className='icon'/>
                    <span>Users</span>
                </li>
                 <li>
                    <LocalGroceryStoreOutlinedIcon className='icon'/>
                    <span>Products</span>
                </li>
                    <li>
                    <CreditCardOutlinedIcon className='icon'/>
                    <span>Orders</span>
                </li>
                <p className="title">CHARTS</p>
                <li>
                    <InsertChartOutlinedIcon className='icon'/>
                    <span>Stats</span>
                </li>
                  <li>
                    <NotificationsActiveOutlinedIcon className='icon'/>
                    <span>Notifications</span>
                </li>
                 </ul>
       </div>
    </div>  )
}

export default SideBar
