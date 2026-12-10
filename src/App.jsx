// import { useState } from "react";
// import Home from "./components/home.jsx";
// import Play from "./components/play.jsx";
// import Sidebar from "./components/Sidebar.jsx";
// import SearchTerm from "./components/SearchTerm";
// import Header from "./components/Header";
// import Products from "./components/Products";
// import Notifications from "./components/Notifications";
// import SignupForm from "./components/SignupForm";
// import TodoApp from "./Pages/TodoApp";
// import Shop from "./Pages/Shop";
// import SearchProduct from "./components/SearchProduct";
// import ProfileSetting from "./Pages/ProfileSetting";
// import Debounce from "./components/Debounce";
// import Pagination from "./components/Pagination";
// import SortableProductList from "./components/SortableProductList";
// import ProductPage from "./Pages/ProductPage";
// import RevisionShop from "./Pages/RevisionShop";
// import RevisionTodo from "./Pages/RevisionTodo";
// import NotesApp from "./Pages/NotesApp";
// import ShoppingCart from "./Pages/ShoppingCart";
// import ExpenseTracker from "./Pages/ExpenseTracker";
// import JobApplication from "./Pages/JobApplication";
// import UserDashboard from "./Pages/UserDashboard";
// import InventoryManager from "./Pages/InventoryManager";
// import ProductComparisonPage from "./Pages/ProductComparisonPage";
// import ProductWishlistPage from "./Pages/ProductWishlistPage";
// import ProductRatingPage from "./Pages/ProductRatingPage";
// import ShoppingCartCoupon from "./Pages/ShoppingCartCoupon";
// import ShoppingCartShipping from "./Pages/ShoppingCartShipping";
// import LocalShop from "./Pages/LocalShop";
// import RecentShop from "./Pages/RecentShop";
// import DebounceProduct from "./Pages/DebounceProduct";
// import ProductManagementDashboard from "./Pages/ProductManagementDashboard";
// import ShopCheckout from "./Pages/ShopCheckout";
// import ShopStock from "./Pages/ShopStock";
// import ShopVariants from "./Pages/ShopVariants";
// import LocalShop2 from "./Pages/LocalShop2";
// import UseEffectRun from "./components/UseEffectRun";
// import TimerUse from "./Pages/TimerUse";
// import KeydownPage from "./Pages/KeydownPage";
// import ResizePage from "./Pages/ResizePage";
// import EffectRefPage from "./Pages/EffectRefPage";
// import UseRefFocus from "./components/UseRefFocus";
// import ClickOutside from "./Pages/ClickOutside";
// import ClickRefButton from "./Pages/ClickRefButton";
// import TimerPage from "./Pages/TimerPage";
// import InputRef from "./Pages/InputRef";
// import RefKeyboardShort from "./Pages/RefKeyboardShort";
// import DebounceRevision from "./Pages/DebounceRevision";
// import SettingsForm from "./Pages/SettingsForm";
// import UserManagement from "./Pages/UserManagement";
// import SearchRace from "./Pages/SearchRace";
// import UserDelete from "./Pages/UserDelete";
// import UserPersistent from "./Pages/UserPersistent";
// import UseReducerShop from "./Pages/UseReducerShop";
// import ShopApp from "./Pages/ShopApp";
// import ThemePage from "./Pages/ThemePage";
// import AuthApp from "./Pages/AuthApp";
// import MemoApp from "./Pages/MemoApp";
// import CallbackApp from "./Pages/CallbackApp";
// import MemoCalculations from "./Pages/MemoCalculations";
// import OptiProductDashboard from "./Pages/OptiProductDashboard";
// import CartDashboard from "./Pages/CartDashboard";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
// import RouteHome from "./Pages/RouteHome";
// import RouteProjects from "./Pages/RouteProjects";
// import RouteAbout from "./Pages/RouteAbout";
// import RouteContact from "./Pages/RouteContact";
// import DashboardNavbar from "./components/DashboardNavbar";
// import RouteDashboard from "./Pages/RouteDashboard";
// import RouteDashboardProjects from "./Pages/RouteDashboardProjects";
// import RouteDashboardTasks from "./Pages/RouteDashboardTasks";
// import RouteDashboardSettings from "./Pages/RouteDashboardSettings";
// import RouteDashboardProfile from "./Pages/RouteDashboardProfile";
// import RouteProfileAccount from "./Pages/RouteProfileAccount";
// import RouteProfileSecurity from "./Pages/RouteProfileSecurity";
// import ExplorerProducts from "./Pages/ExplorerProducts";
// import ExplorerProductsDetails from "./Pages/ExplorerProductsDetails";
// import ProductsQuery from "./Pages/ProductsQuery";
// import RoutesProtectedNavbar from "./components/RoutesProtectedNavbar";
// import RoutesProtectedHome from "./Pages/RoutesProtectedHome";
// import RoutesProtectedProducts from "./Pages/RoutesProtectedProducts";
// import RoutesProtectedLogin from "./Pages/RoutesProtectedLogin";
// import ProtectedRoute from "./components/ProtectedRoute";
// import RoutesProtectedDashboard from "./Pages/RoutesProtectedDashboard";
// import RoutesProtectedProfile from "./Pages/RoutesProtectedProfile";
// import RoutesProtectedSettings from "./Pages/RoutesProtectedSettings";
// import RouterNotFound from "./components/RouterNotFound";
// import NavbarLoginNavigate from "./components/NavbarLoginNavigate";
// import HomeLoginNavigate from "./Pages/HomeLoginNavigate";
// import DashboardLoginNavigate from "./Pages/DashboardLoginNavigate";
// import LoginNavigate from "./Pages/LoginNavigate";
import HomeProductLoader from "./Pages/HomeProductLoader";
import ProductPageProductLoader from "./Pages/ProductPageProductLoader";
import { ProductLoader } from "./components/ProductLoader";
import { ProductDetailsLoader } from "./components/ProductDetailsLoader";
import ProductDetailsPage from "./Pages/ProductDetailsPage";
import ProductErrorElement from "./components/ProductErrorElement";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* <Routes>
          <Route path="/" element={<RouteHome />} />
          <Route path="/projects" element={<RouteProjects />} />
          <Route path="/about" element={<RouteAbout />} />
          <Route path="/contacts" element={<RouteContact />} />
        </Routes> */}

      {/* <DashboardNavbar />
        <Routes>
          <Route path="/dashboard" element={<RouteDashboard />} />
          <Route
            path="/dashboard/projects"
            element={<RouteDashboardProjects />}
          />
          <Route path="/dashboard/tasks" element={<RouteDashboardTasks />} />
          <Route
            path="/dashboard/settings"
            element={<RouteDashboardSettings />}
          />
          <Route path="/dashboard/profile" element={<RouteDashboardProfile />}>
            <Route path="account" element={<RouteProfileAccount />} />
            <Route path="security" element={<RouteProfileSecurity />} />
          </Route>
        </Routes> */}

      {/* <Routes>
          <Route path="/products" element={<ExplorerProducts />} />
          <Route path="/products/:id" element={<ExplorerProductsDetails />} />
        </Routes> */}

      {/* <Routes>
          <Route path="/products" element={<ProductsQuery />} />
        </Routes> */}

      {/* <RoutesProtectedNavbar />
        <Routes>
          <Route path="/" element={<RoutesProtectedHome />} />
          <Route path="/products" element={<RoutesProtectedProducts />} />
          <Route path="/login" element={<RoutesProtectedLogin />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<RoutesProtectedDashboard />} />
            <Route path="/profile" element={<RoutesProtectedProfile />} />
            <Route path="/settings" element={<RoutesProtectedSettings />} />
          </Route>
          <Route path="*" element={<RouterNotFound />} />
        </Routes> */}

      {/* <NavbarLoginNavigate />
        <Routes>
          <Route path="/" element={<HomeLoginNavigate />} />
          <Route path="/dashboard" element={<DashboardLoginNavigate />} />
          <Route path="/login" element={<LoginNavigate />} />
        </Routes> */}

      <Route path="/" element={<HomeProductLoader />} />
      <Route
        path="/products"
        element={<ProductPageProductLoader />}
        loader={ProductLoader}
      />
      <Route
        path="/products/:id"
        element={<ProductDetailsPage />}
        loader={ProductDetailsLoader}
        errorElement={<ProductErrorElement />}
      />
    </>,
  ),
);

function App() {
  // const [cart, setCart] = useState([]);

  // const handleAddToCart = (productId) => {
  //   if (cart.includes(productId)) {
  //     return;
  //   } else {
  //     setCart([...cart, productId]);
  //   }
  // };

  return null;

  // return (
  //   <>
  //     <div>
  //       {/* <Header cart={cart} />
  //       <Products onAddToCart={handleAddToCart} cart={cart} /> */}
  //       {/* <Notifications /> */}
  //       {/* <SignupForm /> */}
  //       {/* <TodoApp /> */}
  //       {/* <Shop /> */}
  //       {/* <SearchProduct /> */}
  //       {/* <ProfileSetting /> */}
  //       {/* <Debounce /> */}
  //       {/* <Pagination /> */}
  //       {/* <SortableProductList /> */}
  //       {/* <ProductPage /> */}
  //       {/* <RevisionShop /> */}
  //       {/* <RevisionTodo /> */}
  //       {/* <NotesApp /> */}
  //       {/* <ShoppingCart /> */}
  //       {/* <ExpenseTracker /> */}
  //       {/* <JobApplication /> */}
  //       {/* <UserDashboard /> */}
  //       {/* <InventoryManager /> */}
  //       {/* <ProductComparisonPage /> */}
  //       {/*<ProductWishlistPage />*/}
  //       {/* <ProductRatingPage /> */}
  //       {/* <ShoppingCartCoupon /> */}
  //       {/* <ShoppingCartShipping /> */}
  //       {/* <LocalShop /> */}
  //       {/* <RecentShop /> */}
  //       {/* <DebounceProduct /> */}
  //       {/* <ProductManagementDashboard /> */}
  //       {/* <ShopCheckout /> */}
  //       {/* <ShopStock /> */}
  //       {/* <ShopVariants /> */}
  //       {/*<LocalShop2 />*/}
  //       {/* <UseEffectRun /> */}
  //       {/* <TimerUse /> */}
  //       {/* <KeydownPage /> */}
  //       {/* <ResizePage /> */}
  //       {/* <EffectRefPage /> */}
  //       {/* <UseRefFocus /> */}
  //       {/* <ClickOutside /> */}
  //       {/* <ClickRefButton /> */}
  //       {/* <TimerPage /> */}
  //       {/* <InputRef /> */}
  //       {/* <RefKeyboardShort /> */}
  //       {/* <DebounceRevision /> */}
  //       {/* <SettingsForm /> */}
  //       {/* <UserManagement /> */}
  //       {/* <SearchRace /> */}
  //       {/* <UserDelete /> */}
  //       {/* <UserPersistent /> */}
  //       {/* <UseReducerShop /> */}
  //       {/* <ShopApp /> */}
  //       {/* <ThemePage /> */}
  //       {/* <AuthApp /> */}
  //       {/* <MemoApp /> */}
  //       {/* <CallbackApp /> */}
  //       {/* <MemoCalculations /> */}
  //       {/* <OptiProductDashboard /> */}
  //       {/* <CartDashboard /> */}
  //     </div>
  //   </>
  // );
}

export default App;
