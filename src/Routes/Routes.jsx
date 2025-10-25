import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import BookDetails from '../pages/BookDetails/BookDetails';
import ReadList from '../pages/ReadList/ReadList';
import Navbar from '../components/Header/Navbar';
import AppNotFound from '../pages/AppNotFound/AppNotFound'

export const router = createBrowserRouter([
  {
    path: "/",
    // element: <div>Hello World</div>,
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch('/booksData.json'),
        Component: Home,
      },
      {
        loader: () => fetch('/booksData.json'),
        path: "/about",
        Component: About,
      },
      {
        loader: () => fetch('/booksData.json'),
        path: 'readList',
        Component: ReadList,
      },
      {
        loader: () => fetch('/booksData.json'),
        path: "/bookDetails/:id",
        Component: BookDetails,
      },
      {
        path: "/appNotFound",
        Component: AppNotFound,
      }
    ]
  },
]);