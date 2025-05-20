import LoginCredentials from "@/components/Login/LoginCredentials/LoginCredentials";
import {Provider} from "react-redux";
import {store} from "@/redux/store";

export default {
   title: "Components/Login/LoginCredentials",
   component: LoginCredentials,
};

const Template = (args: any) => (
   <Provider store={store}>
      <LoginCredentials {...args} />
   </Provider>
);

export const Default = Template.bind({});