import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface State {
    value: string
}

const initialState: State = {
    value: "",
};

const slice = createSlice({
    name: 'slice',
    initialState,
    reducers: {
        updateStore: (state, action: PayloadAction<string>) => {
            state.value = action.payload;
        },
    },
});

export const { updateStore } = slice.actions;
export default slice.reducer;
