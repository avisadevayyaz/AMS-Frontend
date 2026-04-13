import React from "react";
import { Card, Col, Row } from "react-bootstrap";
import { Calendar, Info, Clock } from "lucide-react";
import moment from "moment";
import Pageheader from "../../../../pageheader/pageheader";
import { Link, useNavigate } from "react-router-dom";

const Holidayprofilescreen = ({ Holidaydetail, HolidayLoader }) => {
  const holiday = Holidaydetail?.data;
  const totalday = Holidaydetail?.data?.dates;
  const navigate = useNavigate();

  const getTypeColor = (type) => {
    switch (type) {
      case "national":
        return "bg-primary-subtle text-primary fw-semibold px-3 py-2 rounded";
      case "religious":
        return "bg-success-subtle text-success fw-semibold px-3 py-2 rounded";
      case "cultural":
        return "bg-purple-100 text-purple-800 fw-semibold px-3 py-2 rounded";
      default:
        return "bg-secondary-subtle text-secondary px-3 py-2 rounded";
    }
  };

  const getStatusColor = (status) => {
    return status === "active"
      ? "bg-success-subtle text-success fw-semibold px-3 py-2 rounded"
      : "bg-danger-subtle text-danger fw-semibold px-3 py-2 rounded";
  };

  return (
    <>
      <Row className="">
        <Col md={1} className="pt-2">
          <Link onClick={() => navigate(-1)}>
            <i
              style={{ fontSize: "30px" }}
              className="bi text-primary bi-arrow-left-circle text-xl"
            ></i>
          </Link>
        </Col>
        <Col md={11}>
          <Pageheader
            title="Holiday Details"
            heading="Holiday"
            active="Holiday Details"
          />
        </Col>
      </Row>
      <Card className="p-4">
        <div className="mb-4">
          <h2 className="fw-bold text-dark mb-2">{holiday?.name}</h2>
          <p className="text-muted">{holiday?.description}</p>

          <div className="d-flex gap-2 flex-wrap mt-3">
            <span className={getTypeColor(holiday?.type)}>
              {holiday?.type.charAt(0).toUpperCase() + holiday?.type.slice(1)}
            </span>

            <span className={getStatusColor(holiday?.status)}>
              {holiday?.status.charAt(0).toUpperCase() +
                holiday?.status.slice(1)}
            </span>
          </div>
        </div>

        <hr />

        <div className="d-flex flex-column gap-4">
          <div className="d-flex gap-3">
            <Clock size={20} className="text-primary mt-1" />
            <div>
              <h5 className="fw-semibold  text-dark">Total Days</h5>
              <p className="text-muted mb-0">
                This holiday spans {totalday?.length} days
              </p>
            </div>
          </div>

          <div>
            <div className="d-flex align-items-center gap-2 mb-3">
              <Calendar size={20} className="text-success" />
              <h5 className="fw-semibold mb-0  text-dark">Holiday Dates</h5>
            </div>

            <div className="row ps-4">
              {holiday?.dates?.map((date, index) => (
                <div key={index} className="col-12 col-md-6 mb-2">
                  <div
                    className="p-3 rounded border"
                    style={{
                      background: "linear-gradient(to right, #eff6ff, #dbeafe)",
                      borderColor: "#bfdbfe",
                    }}
                  >
                    <p className="fw-medium text-primary mb-0">
                      {moment(date).format("dddd, MMMM D, YYYY")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </>
  );
};

export default Holidayprofilescreen;
