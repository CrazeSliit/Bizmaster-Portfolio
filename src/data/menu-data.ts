import { IMenuDT } from "@/types/menu-d-t";


const menu_data:IMenuDT[] = [];



export default menu_data;

// mobile menus 
export const mobile_menu_data:{
  id: number;
  title: string;
  link: string;
  dropdown_menus: {
      title: string;
      link: string;
  }[];
}[] = []