import React from "react";
import {Provider} from "react-redux";
import {store} from "@/redux/store";
import RegistrationCredentials from "./RegistrationCredentials";

export default {
   title: "Components/Login/RegistrationCredentials",
   component: RegistrationCredentials,
};

const Template = (args: any) => (
   <Provider store={store}>
      <RegistrationCredentials {...args} />
   </Provider>
);

export const NameAndSurnameCredentials = Template.bind({});
