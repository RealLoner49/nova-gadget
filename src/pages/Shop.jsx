import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import Icon from "../components/Icon.jsx";

const categories = ["All", "Phones", "Gadgets", "Accessories"];
const sorters = [
  { id: "featured", label: "Featured" },
  { id: "priceLow", label: "Price: Low → High" },
  { id: "priceHigh", label: "Price: High → Low" },
  { id: "rating", label: "Top Rated" }
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQ = searchParams.get("q") ?? "";
  const initialCat = categories.includes(searchParams.get("cat"))
    ? searchParams.get("cat")
    : "All";
  const initialSort = sorters.some(s => s.id === searchParams.get("sort"))
    ? searchParams.get("sort")
    : "featured";

  const [q, setQ] = useState(initialQ);
  const [cat, setCat] = useState(initialCat);
  const [sort, setSort] = useState(initialSort);

  const location = useLocation();

  useEffect(() => {
    const params = {};
    if (q) params.q = q;
    if (cat && cat !== "All") params.cat = cat;
    if (sort && sort !== "featured") params.sort = sort;
    setSearchParams(params, { replace: true });
  }, [q, cat, sort, setSearchParams]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = products.slice();

    if (cat !== "All") list = list.filter(p => p.category === cat);

    if (query) {
      list = list.filter(p =>
        [p.name, p.brand, p.category, p.badge].some(v => String(v).toLowerCase().includes(query))
      );
    }

    switch (sort) {
      case "priceLow":
        list.sort((a, b) => a.price - b.price);
        break;
      case "priceHigh":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // keep order
        break;
    }
    return list;
  }, [q, cat, sort]);

  return (
    <div className="page">
      <section className="section">
        <SectionHeader
          kicker="Shop"
          title="Phones, gadgets & accessories"
          subtitle="Search the catalog, filter by category, and add items to cart."
        />

        <div className="filters">
          <div className="searchWrap">
            <span className="searchIcon" aria-hidden="true">
              <Icon name="search" />
            </span>
            <input
              className="input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search phones, brands, accessories..."
              aria-label="Search products"
            />
          </div>

          <div className="selectRow">
            <label className="selectLabel">
              Category
              <select className="select" value={cat} onChange={(e) => setCat(e.target.value)}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>

            <label className="selectLabel">
              Sort
              <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
                {sorters.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="grid">
          {filtered.map((p, idx) => (
            <ProductCard
              key={`${p.id}-${idx}`}
              p={p}
              parentSearch={location.search}
            />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <div className="emptyTitle">No matches</div>
            <div className="muted">Try a different keyword or category.</div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
