import Readable from "@/components/templates/index/readable";
import Banner from "@/components/templates/index/Banner";
import Latest from "@/components/templates/index/latest";
import Recommended from "@/components/templates/index/recommended";
export default function Main() {
    return (
        <>
            <Banner />
            <Recommended />
            <Readable />
            <Latest />
        </>
    );
}
