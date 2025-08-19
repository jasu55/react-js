// const data = [
//   {
//     title: "Enterprise",
//     price: 99,
//     features: [
//       "unlimited products",
//       "unlimited subscribers",
//       "advanced analytics",
//       "dedicated support representative",
//       "marketing automations",
//       "custom integrations",
//     ],
//     description: "Dedicated support and infrastructure for your company.",
//   },
//   {
//     title: "Hobby",
//     price: 19,
//     features: [
//       "limited products",
//       "limited subscribers",
//       "basic analytics",
//       "community support",
//     ],
//     description: "Perfect for hobby projects and personal use.",
//   },
//   // Add more plans here if needed
// ];

// const Home = () => {
//   return (
//     <div className="flex bg-white w-full h-screen justify-center items-center flex-wrap">
//       {data.map((plan, idx) => (
//         <div
//           key={plan.title + idx}
//           class="flex flex-col w-70 h-100 bg-gray-900 rounded-2xl p-8 m-7"
//         >
//           <p class="text-lg font-semibold text-indigo-600">{plan.title}</p>
//           <p class="text-3xl font-bold text-stone-100 mt-3 mb-3">
//             ${plan.price} <span class="text-xs text-gray-500 ">/month</span>
//           </p>
//           <p class="text-stone-100 text-sm mb-4">{plan.description}</p>
//           <ul class="text-stone-100 text-sm">
//             {plan.features.map((feature) => (
//               <li key={feature}>
//                 <span class="text-indigo-600">&#10003;</span> {feature}
//               </li>
//             ))}
//           </ul>
//           <button class="bg-indigo-600 text-white py-2 px-4 rounded mt-4">
//             Get Started today
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };
// import { Round, Box } from "@/components";

// const Home = () => {
//   return (
//     <div class="flex gap-2">
//       <Round />
//       <Box />
//       <Round />
//     </div>
//   );
// };
// export default Home;

import { Header, Description } from "@/components";
const Home = () => {
  return (
    <div className="">
      <div className="flex ">
        <Header imgSneakers="https://www.seavees.com/cdn/shop/files/Womens_Cardinal_Sneaker_Latte-WCCSC23NSP_LAT_Side.jpg?v=1688074605" />
        <Header imgSneakers="https://www.seavees.com/cdn/shop/files/Womens_Cardinal_Sneaker_Latte-WCCSC23NSP_LAT_Qtr.jpg?v=1688074610&width=990" />
        <Header imgSneakers="https://www.seavees.com/cdn/shop/files/women_cardinal_sneaker_latte_pdp_3.jpg?v=1688074614&width=990" />
      </div>
      <div className="flex gap-4">
        <Description textDescription="Whether you're looking for a shoe for work, travel, or a night out, the Cardinal Sneaker has you covered with its sleek leather upper and padded collar. Finished with a flag tag featuring the same heritage webbing design as our shoes from the '60s." />
        <Description textDescription="The Cardinal Sneaker is designed for all-day comfort and style, making it the perfect choice for any occasion." />
      </div>
    </div>
  );
};
export default Home;
