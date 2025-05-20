import {useAppSelector} from "@/redux/hooks";
import {selectUser} from "@/redux/selectors/authSelectors";

export const useUser= () => {
   return useAppSelector(selectUser);
};