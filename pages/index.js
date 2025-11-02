// src/pages/index.js
import React from "react";
import Head from "next/head";
import ProductGrid from "../components/ProductGrid";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home({ products }) {
  return (
    <>
      <Head>
        <title>Appscrip PLP | Nandu Ala</title>
        <meta name="description" content="Featured Products - FakeStore API SSR" />
        <meta property="og:title" content="Appscrip PLP" />
        <meta property="og:description" content="A responsive PLP with filters, sorts, and SSR support." />
      </Head>

      <Navbar />
      <main>
        <h1 style={{ textAlign: "center", margin: "2rem 0" }}>Featured Products</h1>
        <ProductGrid initialProducts={products} />
      </main>
      <Footer />
    </>
  );
}

// ✅ Server Side Rendering (SSR)
export async function getServerSideProps() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const data = await res.json();
    return { props: { products: data } };
  } catch (error) {
    console.error("Error fetching products:", error);
    return { props: { products: [] } };
  }
}
