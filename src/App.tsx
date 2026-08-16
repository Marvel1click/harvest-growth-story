import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Toaster } from "@/components/ui/sonner";
import { StoreProvider } from "@/storefront/StoreProvider";
import { StoreLayout } from "@/storefront/components/StoreLayout";
import { BasketPage } from "@/storefront/pages/BasketPage";
import { BoxesPage } from "@/storefront/pages/BoxesPage";
import { DeliveryPage } from "@/storefront/pages/DeliveryPage";
import { HomePage } from "@/storefront/pages/HomePage";
import { ShopPage } from "@/storefront/pages/ShopPage";
import { StoreNotFound } from "@/storefront/pages/StoreNotFound";

const App = () => (
  <BrowserRouter>
    <StoreProvider>
      <Routes>
        <Route element={<StoreLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/boxes" element={<BoxesPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/basket" element={<BasketPage />} />
          <Route path="*" element={<StoreNotFound />} />
        </Route>
      </Routes>
      <Toaster position="bottom-right" />
    </StoreProvider>
  </BrowserRouter>
);

export default App;
