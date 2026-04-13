import BonusPoolManageScreen from '../../../../components/screens/HomeScreens/BonusPoolScreen/BonusPoolManageScreen/BonusPoolManageScreen'
import {  selectGenerateBonusPoolLoader, selectGetAllBonusPool, selectGetAllBonusPoolLoader } from '../../../../selectors/selectors';
import { useDispatch, useSelector } from "react-redux";
import { getAllUserBonusPool, generateBonusPool } from '../redux/action';
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import { toast } from "react-toastify";
import GenerateBonusPoolModal from './GenerateBonusPoolModel';

const BonusPoolManage = () => {
    const dispatch = useDispatch();

    const getAllBonusPoolLoader = useSelector(selectGetAllBonusPoolLoader);
    const getAllBonusPool = useSelector(selectGetAllBonusPool);
    const generateBonusPoolLoader = useSelector(selectGenerateBonusPoolLoader);

    const [searchUsers, setSearchUsers] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const [openModal, setOpenModal] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);

    const limit = 10;
    const [searchTermDebounced] = useDebounce(searchUsers, 300);

    useEffect(() => {
        dispatch(getAllUserBonusPool({
            search: searchTermDebounced,
            page: currentPage,
            limit,
        }));
    }, [dispatch, currentPage, searchTermDebounced]);

    const openGenerateModal = (userId) => {
        setSelectedUserId(userId);
        setOpenModal(true);
    };

    const handleGeneratePool = async (percentage) => {
        try {
            if (![5, 10].includes(percentage)) {
                toast.error("Only 5% or 10% allowed");
                return;
            }

            await dispatch(
                generateBonusPool({
                    userId: selectedUserId,
                    percentage,
                })
            );

            toast.success("Bonus pool generated successfully");
            setOpenModal(false);

            dispatch(getAllUserBonusPool({
                search: searchTermDebounced,
                page: currentPage,
                limit,
            }));
        } catch (error) {
            toast.error(error?.message || "Failed to generate bonus pool");
        }
    };

    return (
        <>
            <BonusPoolManageScreen
                handleClearFilters={() => {
                    setSearchUsers("");
                    setCurrentPage(1);
                }}
                setCurrentPage={setCurrentPage}
                setSearchUsers={setSearchUsers}
                loader={getAllBonusPoolLoader}
                bonusPool={getAllBonusPool}
                searchUsers={searchUsers}
                currentPage={currentPage}
                limit={limit}
                onGeneratePool={openGenerateModal}   
            />

            <GenerateBonusPoolModal
                show={openModal}
                handleClose={() => setOpenModal(false)}
                handleGenerate={handleGeneratePool}
                loader={generateBonusPoolLoader}
            />
        </>
    );
};

export default BonusPoolManage;
