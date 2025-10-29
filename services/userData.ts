export interface UserData {
    name: string;
    phone: string;
}

const USER_DATA_KEY = 'safestop_user_data';

export const saveUserData = (data: UserData): void => {
    try {
        localStorage.setItem(USER_DATA_KEY, JSON.stringify(data));
    } catch (error) {
        console.error("Error saving user data to localStorage:", error);
    }
};

export const loadUserData = (): UserData | null => {
    try {
        const dataString = localStorage.getItem(USER_DATA_KEY);
        if (dataString) {
            return JSON.parse(dataString);
        }
        return null;
    } catch (error) {
        console.error("Error loading user data from localStorage:", error);
        return null;
    }
};

export const clearUserData = (): void => {
    try {
        localStorage.removeItem(USER_DATA_KEY);
    } catch (error) {
        console.error("Error clearing user data from localStorage:", error);
    }
};
