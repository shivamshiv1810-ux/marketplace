"use client";

import { useState, useMemo, useEffect } from "react";
import BaseTable, { ColumnConfig } from "../base/BaseTable";
import BaseTabs from "../base/BaseTab";
import { MenuItem } from "primereact/menuitem";
import { BsThreeDotsVertical } from "react-icons/bs";
import BaseButton from "../base/BaseButton";
import BaseMenu from "../base/BaseMenu";
import { fetchOffers } from "@/lib/store/slices/myOffersSlice";
import { getTranslationSync } from "@/i18n/i18n";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { OfferData } from "@/types/offers";

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

const MyOffers = () => {
  const dispatch = useAppDispatch();
  const { offers, loading } = useAppSelector((state) => state.offers);

  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const tabConfigs = useMemo(
    () => [
      { label: t("myOffersConstants.all"), value: "all" },
      { label: t("myOffersConstants.accepted"), value: "accepted" },
      { label: t("myOffersConstants.pending"), value: "pending" },
      { label: t("myOffersConstants.declined"), value: "declined" },
    ],
    []
  );

  const tabs = useMemo(() => tabConfigs.map((tab) => tab.label), [tabConfigs]);

  useEffect(() => {
    dispatch(fetchOffers());
  }, [dispatch]);

  const filteredData = useMemo(() => {
    const currentTab = tabConfigs[activeTabIndex]?.value ?? "all";

    if (currentTab === "all") {
      return offers;
    }

    return offers.filter((offer) => offer.status === currentTab);
  }, [activeTabIndex, offers, tabConfigs]);

  const handleTabChange = (index: number, label: string) => {
    setActiveTabIndex(index);
    console.info("Tab changed to:", label);
  };

  const handleView = (rowData: OfferData) => {
    console.info("View:", rowData);
  };

  const handleEdit = (rowData: OfferData) => {
    console.info("Edit:", rowData);
  };

  const handleDelete = (rowData: OfferData) => {
    console.info("Delete:", rowData);
  };

  const getStatusBadge = (status: OfferData["status"]) => {
    const statusColors: Record<OfferData["status"], string> = {
      pending: "bg-yellowPrimary bg-opacity-10 text-yellowPrimary",
      accepted: "bg-deepTeal bg-opacity-10 text-deepTeal",
      declined: "bg-redPrimary bg-opacity-10 text-redPrimary",
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-small font-textBase ${statusColors[status]}`}
      >
        {status}
      </span>
    );
  };

  const actionsBodyTemplate = (rowData: OfferData) => {
    const items: MenuItem[] = [
      {
        label: t("myOffersConstants.view"),
        icon: "pi pi-eye",
        command: () => handleView(rowData),
        className: "border-0 bg-whitePrimary"
      },
      {
        separator: true,
      },
      {
        label: t("myOffersConstants.edit"),
        icon: "pi pi-pencil",
        command: () => handleEdit(rowData),
        className: "border-0 bg-whitePrimary"
      },
      {
        separator: true,
      },
      {
        label: t("myOffersConstants.delete"),
        icon: "pi pi-trash",
        command: () => handleDelete(rowData),
        className: "text-redPrimary border-0 bg-whitePrimary",
      },
    ];

    return (
      <div className="flex justify-center">
        <BaseMenu items={items} id={`popup_menu_${rowData.id}`} className="p-2 rounded">
          <BaseButton
            className="p-2 bg-lightGrayAlpha hover:bg-lightGray rounded-full border-0"
            aria-label="Actions"
          >
            <BsThreeDotsVertical className="text-deepGray" />
          </BaseButton>
        </BaseMenu>
      </div>
    );
  };

  const columns: ColumnConfig<OfferData>[] = [
    {
      field: "projectName",
      header: t("myOffersConstants.projectName"),
      sortable: true,
    },
    {
      field: "customer",
      header: t("myOffersConstants.customer"),
      sortable: true,
    },
    {
      field: "offerPrice",
      header: t("myOffersConstants.offerPrice"),
      sortable: true,
    },
    {
      field: "status",
      header: t("myOffersConstants.status"),
      sortable: true,
      body: (rowData) => getStatusBadge(rowData.status),
    },
    {
      field: "date",
      header: t("myOffersConstants.date"),
      sortable: true,
    },
    {
      field: "actions",
      header: "",
      sortable: false,
      body: actionsBodyTemplate,
    },
  ];

  return (
    <div>
      <BaseTabs
        tabs={tabs}
        activeIndex={activeTabIndex}
        onChange={handleTabChange}
        className="rounded p-4 bg-lightGray"
      />
      <div>
        <BaseTable
          data={filteredData}
          columns={columns}
          searchable={true}
          searchPlaceholder={t("myOffersConstants.searchOffers")}
          searchFields={["projectName", "customer"]}
          defaultRowsPerPage={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          emptyMessage={t("myOffersConstants.noOffersFound")}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default MyOffers;
