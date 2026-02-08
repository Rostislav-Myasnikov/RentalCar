import CatalogList from "@/components/CatalogList/CatalogList"
import { Filter } from "@/components/Filter/filter";
import {getBrands, getCars} from "@/lib/Api/api";


export default async function Catalog() {
    const list = await getCars({});
    const brands = await getBrands()

    return <>
    <Filter draft= {brands}/>
    <CatalogList draft={list}/>
    </>
}